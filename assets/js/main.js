const date = document.querySelector("#date")
const main = document.querySelector("#main")
const parag = document.querySelector("#parag")
const box  =document.querySelector("#box")

const name = prompt("adınızı giriniz").toUpperCase()
date.innerHTML = new Date().toUTCString()
main.innerHTML  = `MERHABA, ${name}! HOŞ GELDİN!`
parag.innerHTML = `tarihinde kodluyoruz frontend web development patikasının javascript <br> bölümü 1.Ödevindesiniz`
box.innerHTML = `KODLUYORUZ` 