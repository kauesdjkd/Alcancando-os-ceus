function Aviao(context, imagem){
    this.context = context
    this.imagem = imagem
    this.x = -100
    this.y = 100
    this.velocidadeX = 8       // quão rápido anda pro lado
    this.velocidadeY = 4       // quanto desce por frame (0 = reto)
    this.direcao = 1           // 1 = esquerda→direita, -1 = direita→esquerda
    this.yMin = 50             // altura inicial mínima
    this.yMax = 300            // altura inicial máxima
    this.ativo = false
}

Aviao.prototype = {
    atualizar: function(){
        if (!this.ativo) return
        this.x += this.velocidadeX * this.direcao
        this.y += this.velocidadeY
        // saiu da tela por qualquer lado? desliga
        if (this.x > 500 || this.x < -100 || this.y > 1000) this.ativo = false
    },
    desenhar: function(){
        if (!this.ativo) return
        var ctx = this.context
        if (this.direcao == -1){
            // espelha a imagem pra ele "olhar" pra esquerda
            ctx.save()
            ctx.translate(this.x + 100, this.y)
            ctx.scale(-1, 1)
            ctx.drawImage(this.imagem, 0, 0, 128, 128)
            ctx.restore()
        } else {
            ctx.drawImage(this.imagem, this.x, this.y, 100, 100)
        }
    },
    retangulosColisao: function(){
        if (!this.ativo) return []
        return [{ x: this.x + 10, y: this.y + 30, largura: 60, altura: 30 }]
    },
    colidiuCom: function(sprite){},
    aparecer: function(){
        // sorteia o lado: 1 ou -1
        this.direcao = Aleatorio(0, 1) == 0 ? 1 : -1
        this.x = this.direcao == 1 ? -100 : 500
        this.y = Aleatorio(this.yMin, this.yMax)
        this.ativo = true
    }
}