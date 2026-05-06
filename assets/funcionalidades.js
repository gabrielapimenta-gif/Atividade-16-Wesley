function validarFormulario() {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    if (nome == "" || email == "" || mensagem == "") {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');

    if (form) {
        form.onsubmit = function(event) {
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            if (nome === "" || email === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos obrigatórios: Nome, E-mail e Mensagem.");
                event.preventDefault();
                return false;
            }

            if (!email.includes('@') || !email.includes('.')) {
                alert("Por favor, insira um e-mail válido.");
                event.preventDefault();
                return false;
            }

            alert("Mensagem enviada com sucesso!");
            return true;
        };
    }
});