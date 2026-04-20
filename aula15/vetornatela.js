let valores = [8, 1, 7, 6, 2, 9] 
/*for(let pos = 0; pos < valores.length; pos++){
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}
for(let pos in valores){
    console.log(valores[pos])
}*/
valores.sort()
console.log(valores)

let pos = valores.indexOf(10)
if (pos == -1){
    console.log('O valor não foi encontrado.')
}else{
console.log(`O valor está na posição ${pos}`)
}


