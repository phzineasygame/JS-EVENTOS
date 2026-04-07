const input = document.getElementById("textinput");
const result = document.getElementById("result");

input.addEventListener("input", function () {
    const texto = input.value;

    // Mostra o texto
    result.textContent = texto === "" ? "Digite..." : texto;

    // Condição correta
    if (texto.length > 10) {
        result.style.color = "red"; // força direto no estilo
    } else {
        result.style.color = "black";
    }
});