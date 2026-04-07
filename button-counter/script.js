
const result = document.getElementById("result");
const btnSoma = document.getElementById("btnSoma");
const btnSubtracao = document.getElementById("btnSubtracao");


let contador = 0;


function atualizarTela() {
    result.textContent = contador;
}


btnSoma.addEventListener("click", function() {
    contador++;
    atualizarTela();
});


btnSubtracao.addEventListener("click", function() {
    contador--;
    atualizarTela();
});