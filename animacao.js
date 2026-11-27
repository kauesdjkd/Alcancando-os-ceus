function Animacao(context) {
    this.context = context;
    this.sprites = [];
    this.ligado = false;
    this.processamento = []
}
Animacao.prototype = {
    novoSprite: function(sprite) {
        this.sprites.push(sprite);
    },
    novoProcessamento: function(processamento) {
        this.processamento.push(processamento);
    },
    ligar: function() {
        this.ligado = true;
        this.proximoFrame();
    },
    desligar: function() {
        this.ligado = false;
    },
    proximoFrame: function() {
        // puedo continues?
        if (! this.ligado) return;

        // a cada ciclo, limpa a tela anterior ou desenha um fundo
        this.limparTela();

        // atualização do estado do sprite
        for (var i in this.sprites)
            this.sprites[i].atualizar();

        // Desenhando sprite
        for (var i in this.sprites)
            this.sprites[i].desenhar();

        // roda o colisor e tudo que eu quero registrar a cada frame
        for (var i in this.processamento){
            this.processamento[i].processar()    
        }

        // Chamar proximo ciclo
        var animacao = this;
        requestAnimationFrame(function() {
            animacao.proximoFrame();
        }); 
    },
    limparTela: function(){
        var ctx = this.context;
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    }
}