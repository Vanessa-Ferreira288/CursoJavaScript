function contar(){
    var inicio = document.getElementById('txtini').value
    var fim = document.getElementById('txtfim').value
    var passo = document.getElementById('txtpas').value //pegando o valores de cada caixa de texto

    var res = document.getElementById('res')//Concatenando com o res do html
    
    if (inicio.length == 0 || fim.length == 0 || passo.length == 0){
        res.innerHTML = 'Impossível contar'
    }else{
        //Converte para número só depois de verificar se não está vazio
        inicio = Number(inicio)
        fim = Number(fim)
        passo = Number(passo)
        if (passo <= 0){
            window.alert('Passo inválido! Considerando passo = 1')
            passo = 1
        }
        res.innerHTML = 'Contando: <br>'
        if (inicio < fim){
            //Contagem Crescente
            for(var c = inicio; c <= fim ; c += passo){
                res.innerHTML += `${c} 👉 `
            }
        }else {
            //Contagem Decrescente
            for(var c = inicio; c >= fim; c -= passo){
                res.innerHTML += `${c} 👉 `
            }
        }
        res.innerHTML += `\u{1F3C1}`
    }
}