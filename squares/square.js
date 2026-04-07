const square = document.getElementById("square");

// Estado inicial
const textoInicial = "Passe o mouse";
const corInicial = "lightgray";

// Clique
square.addEventListener("click", () => {
    square.textContent = "Clicou!";
    square.style.backgroundColor = "green";
});

// Mouse entrando
square.addEventListener("mouseenter", () => {
    square.textContent = "Entrou!";
    square.style.backgroundColor = "blue";
});

// Mouse pressionado (mousedown)
square.addEventListener("mousedown", () => {
    square.textContent = "Segurando!";
    square.style.backgroundColor = "orange";
});

// Mouse saindo (restaura tudo)
square.addEventListener("mouseout", () => {
    square.textContent = textoInicial;
    square.style.backgroundColor = corInicial;
});