function Objeto(context, imagem){
    this.context = context;
    this.imagem = imagem
    this.imgWidth = 96
    this.imgHeigth = 96
    this.x = 0;
    this.y = 0;
    this.velocidadeX = 0;
    this.velocidadeY = 10;
    this.ativo = true
    this.unico = false
    this.minAle = 0
    this.maxAle = 0
}

function Aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

Objeto.prototype = {
    atualizar: function(){
        if (!this.ativo) return
        this.x += this.velocidadeX
        this.y -= this.velocidadeY

        if (this.y > 1000) {
            if (this.unico) { this.ativo = false; return }
            this.y = -10
            this.x = Math.floor(Math.random() * (this.maxAle - this.minAle + 1)) + this.minAle
        }
        // limite pra nao vazar das parede
        var limite = this.context.canvas.width - this.imgHeigth
        if (this.x < 0) this.x = 0
        if (this.x > limite) this.x = limite
    },
    desenhar: function(){
        var ctx = this.context;
        if (!this.ativo) return 
            // Guardar configurações atuais do contexto
            ctx.save();
            ctx.drawImage(this.imagem, this.x, this.y, this.imgWidth, this.imgHeigth)
            ctx.restore();
    },
    // COLISÃO ---------------
    retangulosColisao: function(){
        if (!this.ativo) return []
            return[{
                x: this.x,
                y: this.y,
                largura: 52,
                altura: 52
            }]
    },
    colidiuCom: function(sprite) {
        if(!(sprite instanceof Tester)) return // só fica de zoi na funcao Tester
        if (this.unico) { this.ativo = false; return }    
        this.y = -128
        this.x = Math.floor(Math.random() * (this.maxAle - this.minAle + 1)) + this.minAle
    },
    aparecer: function(){
        this.y = -128
        this.x = Math.floor(Math.random() * (this.maxAle - this.minAle + 1)) + this.minAle
        this.ativo = true
    }
}
