let contador = 0;
const display = document.getElementById("display");

function atualizar() {
    display.textContent = contador;
}

document.addEventListener("keydown", function(event) {
    
    if (event.key === "ArrowUp") {
        contador++;
        atualizar();
    }

    if (event.key === "ArrowDown") {
        contador--;
        atualizar();
    }
});