let menu = document.getElementById("menu")
let seletor = document.getElementById("numCartas")
let inicio = document.getElementById("iniciar")
let tabuleiro = document.getElementById('tabuleiro')

for (let qtdCartas = 4; qtdCartas <= 10; qtdCartas +=2 ) {
    let numeroDeOpcoes = qtdCartas * qtdCartas;
    let novaOpcao = document.createElement('option');

    novaOpcao.value = numeroDeOpcoes;
    novaOpcao.innerHTML = numeroDeOpcoes;
    seletor.appendChild(novaOpcao);
}

inicio.addEventListener("click", () => {
    menu.classList.add('escondido');
    tabuleiro.classList.remove('escndido');
})