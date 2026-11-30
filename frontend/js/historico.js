async function carregarPedidos() {
    const lista = document.getElementById("lista-pedidos");

    try {
        const resposta = await fetch("http://localhost:3333/api/pedidos", {
            credentials: "include"
        });

        if (!resposta.ok) {
            lista.innerHTML = "<p>Entre na sua conta para ver seus pedidos.</p>";
            return;
        }

        const pedidos = await resposta.json();

        lista.innerHTML = "";

        if (pedidos.length === 0) {
            lista.innerHTML = "<p>Você ainda não fez nenhum pedido.</p>";
            return;
        }

        pedidos.forEach(function(pedido) {
            let itens = "";

            pedido.itens.forEach(function(item) {
                itens += `
                    <li>
                        ${item.nome} - ${item.quantidade} unidade(s)
                    </li>
                `;
            });

            lista.innerHTML += `
                <div class="pedido-card">

                    <h2>Pedido #${pedido.id}</h2>

                    <p>Data: ${new Date(pedido.data_pedido).toLocaleDateString("pt-BR")}</p>

                    <p>Status: <span class="status-pedido">${pedido.status}</span></p>

                    <h3>Produtos:</h3>

                    <ul>
                        ${itens}
                    </ul>

                    <p class="valor-pedido">
                        Total: R$ ${Number(pedido.valor_total).toFixed(2).replace(".", ",")}
                    </p>

                </div>
            `;
        });

    } catch (erro) {
        lista.innerHTML = "<p>Não foi possível carregar seus pedidos.</p>";
    }
}

carregarPedidos();