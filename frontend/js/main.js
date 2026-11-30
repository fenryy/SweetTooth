const imagensProdutos = {
    "Brigadeiro Tradicional": "tradicional.jpg",
    "Beijinho": "beijinho.jpg",
    "Leite Ninho": "leite-ninho.jpg",
    "Ninho com Nutella": "ninho-nut.jpg",
    "Paçoca": "pacoca.jpg",
    "Churros": "churros.jpg",
    "Chocolate Meio Amargo": "amargo.jpg",
    "Prestígio": "prestigio.jpg",
    "Café": "cafe.jpg",
    "Limão": "limao.jpg",
    "Maracujá": "maracuja.jpg",
    "Morango": "morango.jpg",
    "Pistache": "pistache.jpg",
    "Doce de Leite": "doce.jpg",
    "Oreo": "oreo.jpg",
    "Ovomaltine": "ovo.jpeg",
    "Coco Queimado": "coco.jpg",
    "Sensação": "sensa.jpg",
    "Brigadeiro Branco": "branco.jpg",
    "Caramelo Salgado": "sal.jpg"
};

async function carregarProdutos() {
    const lista = document.getElementById("lista-produtos");

    try {
        const resposta = await fetch("http://localhost:3333/api/produtos");

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos");
        }

        const produtos = await resposta.json();

        lista.innerHTML = "";

        produtos.forEach(function(produto) {
            const imagem = imagensProdutos[produto.nome] || "brigadeiro1.jpg";

            lista.innerHTML += `
                <div class="produto-card">
                    <div class="produto-imagem">
                        <img src="imagens/${imagem}" alt="${produto.nome}">
                    </div>

                    <h3>${produto.nome}</h3>

                    <p>R$ ${Number(produto.preco).toFixed(2).replace(".", ",")}</p>

                    <button class="botao-comprar" data-id="${produto.id}">
                        Comprar
                    </button>
                </div>
            `;
        });

    } catch (erro) {
        console.log(erro);
        lista.innerHTML = "<p>Não foi possível carregar os produtos.</p>";
    }
}

document.getElementById("lista-produtos").addEventListener("click", function(event) {
    const botao = event.target.closest(".botao-comprar");

    if (!botao) {
        return;
    }

    const id = botao.dataset.id;

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const produtoExistente = carrinho.find(function(item) {
        return item.id == id && !item.personalizado;
    });

    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else {
        carrinho.push({
            id: id,
            quantidade: 1
        });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Produto adicionado ao carrinho!");
});

carregarProdutos();