class GerenciadorDeCartas {
    constructor(gerarUrlDaImagem) {
    thiss.cartasViradaAtualmente = null;
    this.gerarUrlDaImagem = gerarUrlDaImagem;
    }
    criarCarta(nomegatos) {
        let carta = document.createElement('div');
        carta.classList.add('carta');
        carta.innerHTML = `
        <div class="carta-interior">
            <div class="carta-frente"></div>
            <div class="carta-verso">
                <img src="${this.gerarUrlDaImagem(nomegatos)}"
            </div>
        </div>
        `;
        carta.addEventListener('click', evento => this.aoClicarNaCarta(evento))

    }

    aoClicarNaCarta(evento){
        let carta = evento.currentTarget;
        this.virar(carta);
    }

    virar(carta){
        carta.classList.add('selecionada');
    }
}