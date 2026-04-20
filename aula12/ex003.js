var Agora = new Date()
var DiaSem = Agora.getDay()

DiaSem = 0;

switch (DiaSem) {
    case 0:
        console.log('DOMINGO')
        break
    case 1:
        console.log('SEGUNDA')
        break
    case 2:
        console.log('TERÇA')
        break
    case 3:
        console.log('QUARTA')
        break
    case 4:
        console.log('QUINTA')
        break
    case 5:
        console.log('SEXTA')
        break
    case 6:
        console.log('SÁBADO')
        break
    default:
        console.log('ERRO! Data Inválida!')
        break
}