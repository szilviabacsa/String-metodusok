import input from "./input.js"

const txt = await input("Kérek egy szöveget: ")
console.log(txt)

const elsoMegoldas = txt.substring(0, 5)
console.log(`Az első 5 karakter : ${elsoMegoldas}`)

const haromtolNyolcig = txt.substring(2, 8)
console.log(`A 3-tól 8-ig: ${haromtolNyolcig}`)

const ottolVegeig = txt.slice(4, txt.length)
console.log(`5. karaktertől: ${ottolVegeig}`)

const ottolHatonKeresztul = txt.substring(4, 4 + 6)
console.log(`5. karaktertől 6 karakter hosszan: ${ottolHatonKeresztul}`)

const nagyBetus = txt.toUpperCase()
console.log(`Nagybetűkkel: ${nagyBetus}`)

let mindenMasodikNagy = ""
for(let i = 0; i <txt.length; i++){
    if(i % 2 != 0){
        mindenMasodikNagy += txt[i].toUpperCase()
    }
    else{
        mindenMasodikNagy += txt[i]
    }
}
console.log(`Minden második karakter nagybetűs: ${mindenMasodikNagy}`)

const nagyEs = txt.replaceAll("e", "E")
console.log(`Nagy E betűvel: ${nagyEs}`)

const eNelkuliTomb = txt.split('e')
console.log(`E nélküli tömb: ${eNelkuliTomb}`)