const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");


function mostrarDica() {
    mensagem.textContent = "Regue a horta pela manhã.";
}


botao.addEventListener("click", mostrarDica);

