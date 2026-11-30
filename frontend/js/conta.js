
const API = "http://localhost:3333/api/usuarios";

// CADASTRO
const formularioCadastro = document.getElementById("form-cadastro");

if (formularioCadastro) {
    formularioCadastro.addEventListener("submit", async function(event) {
        event.preventDefault();

        try {
            const resposta = await fetch(API + "/cadastro", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: document.getElementById("nome").value,
                    sobrenome: document.getElementById("sobrenome").value,
                    email: document.getElementById("email").value,
                    senha: document.getElementById("senha").value
                })
            });

            const mensagem = await resposta.text();

            document.getElementById("mensagem").textContent = mensagem;

            if (resposta.ok) {
                formularioCadastro.reset();
            }

        } catch (erro) {
            document.getElementById("mensagem").textContent =
                "Não foi possível conectar ao servidor.";
        }
    });
}

// LOGIN
const formularioLogin = document.getElementById("form-login");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", async function(event) {
        event.preventDefault();

        try {
            const resposta = await fetch(API + "/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: document.getElementById("email").value,
                    senha: document.getElementById("senha").value
                })
            });

            const mensagem = await resposta.text();

            document.getElementById("mensagem").textContent = mensagem;

            if (resposta.ok) {
                window.location.href = "../index.html";
            }

        } catch (erro) {
            document.getElementById("mensagem").textContent =
                "Não foi possível conectar ao servidor.";
        }
    });
}