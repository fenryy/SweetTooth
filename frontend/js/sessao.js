const API = "http://localhost:3333/api/usuarios";

const botaoSair = document.getElementById("botao-sair");

async function verificarUsuario() {
    try {
        const resposta = await fetch(API + "/verificar", {
            method: "GET",
            credentials: "include"
        });

        if (resposta.ok) {
            botaoSair.style.display = "inline-block";
        } else {
            botaoSair.style.display = "none";
        }

    } catch (erro) {
        console.log("Não foi possível verificar o login.");
        botaoSair.style.display = "none";
    }
}

botaoSair.addEventListener("click", async function () {
    try {
        const resposta = await fetch(API + "/sair", {
            method: "POST",
            credentials: "include"
        });

        if (resposta.ok) {
            alert("Você saiu da sua conta!");
            window.location.href = window.location.pathname.includes("/paginas/")
                ? "../index.html"
                : "index.html";
        }

    } catch (erro) {
        alert("Não foi possível sair da conta.");
    }
});

verificarUsuario();
