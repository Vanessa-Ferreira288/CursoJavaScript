function tabuada(){
    var num = document.getElementById('num').value
    var tab = document.getElementById('seltab')

    if (num.length == 0){
        window.alert('Por favor, digite um número!')
    }else{
        num = Number(num)
        tab.innerHTML = ''
        for(var c = 1; c <= 10; c++ ){
           var item = document.createElement('option')
           item.text = `${num} x ${c} = ${num*c}`
           item.value = `tab${c}`
           tab.appendChild(item)
        }
    }
}
  /*var c = 1
    res.innerHTML = '' //limpa antes de começar
    while (c <= 10){
        var mult = num * c //É calculado antes de usar
        res.innerHTML += `${num} x ${c} = ${mult} <br>`//Acumula os resultados antes de apagar
        c++
    }*/