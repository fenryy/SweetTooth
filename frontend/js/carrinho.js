
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let produtos = [];

async function carregarCarrinho() {
    try {
        const resposta = await fetch("http://localhost:3333/api/produtos");

        produtos = await resposta.json();

        mostrarCarrinho();

    } catch (erro) {
        document.getElementById("lista-carrinho").innerHTML =
            "<p>Não foi possível carregar os produtos. Verifique o servidor.</p>";
    }
}

function mostrarCarrinho() {
    const lista = document.getElementById("lista-carrinho");

    lista.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
        document.getElementById("total-carrinho").textContent = "R$ 0,00";
        return;
    }

    carrinho.forEach(function(item, index) {
        let nome;
        let preco;
        let detalhes = "";

        if (item.personalizado) {
            nome = item.nome;
            preco = Number(item.preco);

            detalhes = `
                <p class="detalhes-personalizado">
                    Massa: ${item.escolhas.massa}<br>
                    Formato: ${item.escolhas.formato}<br>
                    Recheio: ${item.escolhas.recheio}<br>
                    Confeito: ${item.escolhas.confeito}<br>
                    Cor: ${item.escolhas.cor}
                </p>
            `;

        } else {
            const produto = produtos.find(function(produto) {
                return produto.id == item.id;
            });

            if (!produto) return;

            nome = produto.nome;
            preco = Number(produto.preco);
        }

        const subtotal = preco * item.quantidade;

        total += subtotal;

        lista.innerHTML += `
            <div class="item-carrinho">

                <div>
                    <h3>${nome}</h3>

                    ${detalhes}

                    <p>Preço por unidade: R$ ${preco.toFixed(2).replace(".", ",")}</p>

                    <p>Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}</p>

                    <button class="botao-remover"
                        onclick="removerProduto(${index})">
                        Remover
                    </button>
                </div>

                <div class="controle-quantidade">
                    <button onclick="alterarQuantidade(${index}, -1)">-</button>

                    <span>${item.quantidade}</span>

                    <button onclick="alterarQuantidade(${index}, 1)">+</button>
                </div>

            </div>
        `;
    });

    document.getElementById("total-carrinho").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");
}


function alterarQuantidade(index, valor) {
    if (!carrinho[index]) {
        return;
    }

    carrinho[index].quantidade += valor;

    if (carrinho[index].quantidade <= 0) {
        removerProduto(index);
        return;
    }

    salvarCarrinho();
}


function removerProduto(index) {
    carrinho.splice(index, 1);

    salvarCarrinho();
}

function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    mostrarCarrinho();
}

carregarCarrinho();