// codigos unicos para as direções
var DIRECAO_ESQUERDA = 1;
var DIRECAO_DIREITA = 2;

function Tester(context, teclado, animacao, imagem) {
    this.context = context;
    this.teclado = teclado;
    this.animacao = animacao;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.direcao = DIRECAO_DIREITA;
}
Tester.prototype = {
    atualizar: function(){
        if (this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0){
            this.direcao = DIRECAO_ESQUERDA;
            this.x -= 10;
        }                                                    // limitando pelo tamanho da imagem (-100)
        else if (this.teclado.pressionada(SETA_DIREITA) && this.x < this.context.canvas.width - 100){
            this.direcao = DIRECAO_DIREITA;
            this.x += 10;
        }
    },
    desenhar: function(){
        this.context.drawImage(this.imagem, this.x, this.y, 100, 100);
    },
    // COLISÃO ---------------
    retangulosColisao: function(){
        return[
            {
                x: this.x,
                y: this.y,
                largura: 52,
                altura: 52

            }
        ]
    },
    colidiuCom: function(sprite) {
        if (this.x < sprite.x) { // estou na esquerda
            this.velocidadeX = -Math.abs(this.velocidadeX)} // -
        else {
            this.velocidadeX = Math.abs(this.velocidadeX)} // +
        if (this.y < sprite.y) {// Estou acima
            this.velocidadeY = -Math.abs(this.velocidadeY)} // -
        else {
            this.velocidadeY = Math.abs(this.velocidadeY)} // +
    }
}