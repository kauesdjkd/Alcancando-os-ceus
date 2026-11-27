function Tempo(timer, intervalo, acao){
    this.timer = timer
    this.intervalo = intervalo
    this.acao = acao
    this.proximo = intervalo     // primeira vez em "intervalo" segundos
}

Tempo.prototype = {
    processar: function(){
        if (this.timer.decorrido() >= this.proximo){
            this.acao()
            this.proximo += this.intervalo
        }
    },
    reiniciar: function(){
        this.proximo = this.intervalo
    }
}