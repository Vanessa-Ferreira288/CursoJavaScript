function carregar(){
    var msg = window.document.getElementById('msg') //OBJETO
    var img = window.document.getElementById('imagem')//OBJETO
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora < 12){
        //BOM DIA
        img.src = 'fotomanha.png'
        document.body.style.background = '#fbd2a6'
    }else if (hora >= 12 && hora <= 18){
        //BOA TARDE
        img.src = 'fototarde.png'
        document.body.style.background = '#9cad1a'
    }else{
        //BOA NOITE
        img.src = 'fotonoite.png'
        document.body.style.background = '#1e2326'
    }

}