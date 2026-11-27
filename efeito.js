function Efeito(context){
    this.context = context
    this.texto = ""
    this.x = 0
    this.y = 0
    this.font = "50px Arial"
    this.cor = ''
    this.duracao = 800
    this.inicio = 0
    this.ativo = false
}

Efeito.prototype = {
    disparar: function(){
        this.inicio = performance.now()
        this.ativo = true
    },
    atualizar: function(){
        // acabou o tempo? desliga.
        if (this.ativo && performance.now() - this.inicio > this.duracao){
            this.ativo = false
        }
    },
    desenhar: function(){
        if (! this.ativo) return
        var ctx = this.context
        
        var progresso = (performance.now() - this.inicio) / this.duracao

        ctx.save()
        ctx.globalAlpha = 1 - progresso
        ctx.font = this.font
        ctx.fillStyle = this.cor
        ctx.fillText(this.texto, this.x, this.y - progresso * 60)
        ctx.restore();
    }
}