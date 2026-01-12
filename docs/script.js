
const agora = new Date()
const horas = agora.getHours()
const min = agora.getMinutes()



var hour = document.getElementById("hora")
hour.innerHTML = `São ${horas}:${min} cuida!`

var pic = document.getElementById("foto")
pic.src ="noite.png"
if(horas>=0 && horas <12){
    pic.src ="imagens/manha.png"
    document.body.style.backgroundColor = "#e2e27e"

}
else if(horas>=12 && horas<18){
    pic.src = "imagens/tarde.png"
   document.body.style.backgroundColor= '#9a9a07'
}
else{
    pic.src = "imagens/noite.png"

    document.body.backgroundColor = '#434242'
}