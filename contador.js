function Contador(context){
    this.context = context
    this.x = 0
    this.y = 0
    
    this.crescente = false
    this.duracao = 0
    this.inicio = performance.now()
    
    this.font = "40px Arial"
}

Contador.prototype = {
    atualizar: function(){
        var ctx = this.context;
       


    },
    restante: function(){
        var passou = (performance.now() - this.inicio) / 1000
        return Math.max(0, this.duracao - passou)
    },
    decorrido: function(){
    return (performance.now() - this.inicio) / 1000
    },
    desenhar: function(){
        var ctx = this.context
        ctx.save()

        var total = this.crescente
            ? Math.floor(this.decorrido())   // sobe: 00:00, 00:01, 00:02...
            : Math.ceil(this.restante())     // desce, como antes

        var minutos = String(Math.floor(total / 60)).padStart(2, "0")
        var segundos = String(total % 60).padStart(2, "0")

        ctx.font = this.font
        ctx.fillText(minutos + ":" + segundos, this.x, this.y)
        ctx.restore()
    }
}