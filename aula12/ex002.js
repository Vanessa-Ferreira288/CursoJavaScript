var Agora = new Date()
var Hora = Agora.getHours()
console.log(`Agora são exatamente ${Hora} horas.`)
if (Hora >= 0 && Hora < 6) {
    console.log('BOA MADRUGADA!')
}else if (Hora > 6 && Hora < 12) {
    console.log('BOM DIA!')
}else if (Hora > 12 && Hora < 18) {
    console.log('BOA TARDE!')
}else {
    console.log('BOA NOITE!')
}
