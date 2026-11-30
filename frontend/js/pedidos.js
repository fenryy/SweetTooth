
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const listaResumo = document.getElementById("lista-resumo");
const valorTotal = document.getElementById("valor-total");

async function mostrarResumo() {
    listaResumo.innerHTML = "";

    if (carrinho.length === 0) {
        listaResumo.innerHTML = "<p>Seu carrinho está vazio.</p>";
        valorTotal.textContent = "R$ 0,00";
        return;
    }

    try {
        const resposta = await fetch("http://localhost:3333/api/produtos");

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos.");
        }

        const produtos = await resposta.json();

        let total = 0;

        carrinho.forEach(function(item) {
            let nome;
            let preco;

            if (item.personalizado) {
                nome = item.nome;
                preco = Number(item.preco);
            } else {
                const produto = produtos.find(function(p) {
                    return p.id == item.id;
                });

                if (!produto) return;

                nome = produto.nome;
                preco = Number(produto.preco);
            }

            const subtotal = preco * item.quantidade;
            total += subtotal;

            listaResumo.innerHTML += `
                <div class="item-resumo">
                    <span>${nome} x ${item.quantidade}</span>
                    <strong>
                        ${subtotal.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                        })}
                    </strong>
                </div>
            `;
        });

        valorTotal.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    } catch (erro) {
        console.log(erro);
        listaResumo.innerHTML = "<p>Erro ao carregar os produtos.</p>";
    }
}


// FINALIZAR PEDIDO

document.getElementById("form-pedido").addEventListener("submit", async function(event) {
    event.preventDefault();

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const pedido = {
        nome: document.getElementById("nome").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        numero: document.getElementById("numero").value,
        complemento: document.getElementById("complemento").value,
        observacoes: document.getElementById("observacoes").value,
        pagamento: document.getElementById("pagamento").value,
        produtos: carrinho
    };

    try {
        const resposta = await fetch("http://localhost:3333/api/pedidos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(pedido)
        });

        if (!resposta.ok) {
            alert(await resposta.text());
            return;
        }

        alert("Pedido realizado com sucesso!");

        localStorage.removeItem("carrinho");

        window.location.href = "pedidos.html";

    } catch (erro) {
        console.log(erro);
        alert("Erro ao enviar pedido.");
    }
});


// HISTÓRICO DE PEDIDOS

async function carregarHistorico() {
    const lista = document.getElementById("lista-historico");

    if (!lista) return;

    try {
        const resposta = await fetch("http://localhost:3333/api/pedidos", {
            credentials: "include"
        });

        if (resposta.status === 401) {
            lista.innerHTML = "<p>Entre na sua conta para visualizar seus pedidos.</p>";
            return;
        }

        if (!resposta.ok) {
            throw new Error("Erro ao buscar histórico.");
        }

        const pedidos = await resposta.json();

        lista.innerHTML = "";

        if (pedidos.length === 0) {
            lista.innerHTML = "<p>Você ainda não realizou nenhum pedido.</p>";
            return;
        }

        pedidos.forEach(function(pedido) {
            let itens = "";

            pedido.itens.forEach(function(item) {
                itens += `
                    <p>
                        ${item.nome} x ${item.quantidade}
                        - ${Number(item.preco_unitario).toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                        })}
                    </p>
                `;

                if (item.detalhes_personalizado) {
                    itens += `<p>Personalização: ${item.detalhes_personalizado}</p>`;
                }
            });

            lista.innerHTML += `
                <div class="item-carrinho">
                    <div>
                        <h3>Pedido #${pedido.id}</h3>

                        <p>Data: ${new Date(pedido.data_pedido).toLocaleDateString("pt-BR")}</p>

                        ${itens}

                        <p>Pagamento: ${pedido.forma_pagamento}</p>

                        <strong>
                            Total: ${Number(pedido.valor_total).toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                        </strong>
                    </div>
                </div>
            `;
        });

    } catch (erro) {
        console.log(erro);
        lista.innerHTML = "<p>Não foi possível carregar seus pedidos.</p>";
    }
}

mostrarResumo();
carregarHistorico();