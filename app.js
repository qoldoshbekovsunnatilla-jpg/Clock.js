

let soat =document.querySelector(".soat1")
let minut =document.querySelector(".minut")
let sekund =document.querySelector(".sekund")

setInterval(()=> {
    let sana =new Date()
    let s1 =sana.getHours()
    let m1 =sana.getMinutes()
    let s2 =sana.getSeconds() <10 ? '0'+sana.getSeconds() :sana.getSeconds()
    soat.innerHTML=s1
    minut.innerHTML=m1
    sekund.innerHTML=s2
},1000)


let kun =document.querySelector(".kun")
let oy =document.querySelector(".oy")
let yil =document.querySelector(".yil")

setInterval (() =>{
    let sana2 =new Date()
    let s2 =sana2.getDate()
    let m2 =sana2.getMonth()+1
    let s3 =sana2.getFullYear()
    kun.innerHTML=s2
    oy.innerHTML=m2
    yil.innerHTML=s3
})