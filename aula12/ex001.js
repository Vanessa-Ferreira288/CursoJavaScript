var Idade = 22
console.log(`Você tem ${Idade} anos.`)
if (Idade < 16) {
    console.log('E NÃO vota.')
} else if (Idade < 18 || Idade > 65) {
        console.log('E o seu voto é OPCIONAL.')
} else {
    console.log('E o seu voto é OBRIGATÓRIO!')
}