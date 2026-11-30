const precos = {
    massa: {
        chocolate: 4.00,
        branco: 4.50,
        ninho: 5.00,
        morango: 5.00,
        pistache: 6.00
    },

    formato: {
        redondo: 0,
        quadrado: 0.50,
        coracao: 1.00,
        estrela: 1.00,
        mini: 0.50
    },

    recheio: {
        nenhum: 0,
        nutella: 2.00,
        "doce-leite": 1.50,
        brigadeiro: 1.00,
        beijinho: 1.00,
        morango: 1.50
    },

    confeito: {
        nenhum: 0,
        granulado: 0.50,
        colorido: 0.50,
        coco: 0.50,
        pacoca: 0.50,
        leite: 0.50
    },

    cor: {
        nenhum: 0,
        rosa: 0.50,
        azul: 0.50,
        amarelo: 0.50,
        verde: 0.50,
        lilas: 0.50
    }
};

function calcularPreco() {
    const massa = document.getElementById("massa").value;
    const formato = document.getElementById("formato").value;
    const recheio = document.getElementById("recheio").value;
    const confeito = document.getElementById("confeito").value;
    const cor = document.getElementById("cor").value;

    const quantidade = Number(document.getElementById("quantidade").value);

    let preco = 0;

    if (massa !== "") {
        preco += precos.massa[massa];
    }

    if (formato !== "") {
        preco += precos.formato[formato];
    }

    preco += precos.recheio[recheio];
    preco += precos.confeito[confeito];
    preco += precos.cor[cor];

    const total = preco * quantidade;

    document.getElementById("preco-unitario").textContent =
        "R$ " + preco.toFixed(2).replace(".", ",");

    document.getElementById("preco-total").textContent =
        "R$ " + total.toFixed(2).replace(".", ",");

    return preco;
}

document.querySelectorAll("#form-personalizado select, #quantidade")
    .forEach(function (campo) {
        campo.addEventListener("change", calcularPreco);
    });

document.getElementById("form-personalizado")
    .addEventListener("submit", function (event) {
        event.preventDefault();
    });

function adicionarPersonalizado() {
    const formulario = document.getElementById("form-personalizado");

    if (!formulario.reportValidity()) {
        return;
    }

    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = calcularPreco();

    const personalizado = {
        id: "personalizado-" + Date.now(),
        nome: "Brigadeiro personalizado",
        preco: preco,
        quantidade: quantidade,
        personalizado: true,

        escolhas: {
            massa: document.getElementById("massa").selectedOptions[0].text,
            formato: document.getElementById("formato").selectedOptions[0].text,
            recheio: document.getElementById("recheio").selectedOptions[0].text,
            confeito: document.getElementById("confeito").selectedOptions[0].text,
            cor: document.getElementById("cor").selectedOptions[0].text
        }
    };

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.push(personalizado);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Seu brigadeiro foi adicionado ao carrinho!");

    formulario.reset();


    calcularPreco();
}

document.getElementById("adicionar-carrinho")
    .addEventListener("click", adicionarPersonalizado);

calcularPreco();
