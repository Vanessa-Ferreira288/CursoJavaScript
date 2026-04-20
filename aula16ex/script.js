valores = []
var res = document.getElementById('res')
var resp = document.getElementById('resp')

function adicionar() {
    var num = Number(document.querySelector('input#txtn').value)
    // limpa o resultado sempre que adicionar um novo número
    resp.innerHTML = ''
    if(num <= 0 || num > 100){
        window.alert('Valor inválido! Digite um número entre 1 e 100')
    }else if(valores.includes(num)){
        window.alert('O valor já se encontra na lista.')
    }else{
        valores.push(num)
        var item = document.createElement('option')
        item.text = `O valor ${num} foi adicionado.`
        res.appendChild(item)
    } 
    // limpa a caixa de texto
    document.getElementById('txtn').value = ""
    document.getElementById('txtn').focus()
}
function finalizar() {
    if(valores.length == 0){
        window.alert('Adicione valores antes de finalizar!')
    }else{
        var soma = 0
        for(var c = 0; c < valores.length; c++){
            soma += valores[c]
            if(valores[c] == valores[0]){
                var Maior = valores[c]
                var Menor = valores[c]
            } 
            if(valores[c] > Maior){
                Maior = valores[c]
            }
            if(valores[c] < Menor){
                Menor = valores[c]
            }
        }
        var media = soma/valores.length

        resp.innerHTML = `Ao todo, temos ${valores.length} números cadastrados. <br>`
        resp.innerHTML += `O maior valor informado foi ${Maior} <br>` 
        resp.innerHTML += `O menor valor informado foi ${Menor}<br>`
        resp.innerHTML += `Somando todos os valores, temos ${soma}<br>`
        resp.innerHTML += `A média dos valores digitados é ${media}`
    }
}