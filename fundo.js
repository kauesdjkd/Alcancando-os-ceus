function Fundo(context, imagem){
    this.context = context;
    this.imagem = imagem
    this.velocidade = 0
    this.posicaoEmenda = 0
}

Fundo.prototype = {
    atualizar: function() {
        // Atualizar posição da emenda
        this.posicaoEmenda += this.velocidade

        // Emenda passou da posição
        if (this.posicaoEmenda > this.imagem.height) {
            this.posicaoEmenda = 0
        } 
    },
    desenhar: function(){
        var img = this.imagem;

        // primeira copia
        var posicaoY = this.posicaoEmenda - img.height
        this.context.drawImage(img, 0, posicaoY, img.width, img.height)

        // segunda copia
        posicaoY = this.posicaoEmenda
        this.context.drawImage(img, 0, posicaoY, img.width, img.height)
    }
}