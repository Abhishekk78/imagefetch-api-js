let img = document.getElementById("img")
let btn = document.getElementById("btn")
let src = document.getElementById("src")

async function Fetchdata() {

    const res = await fetch("https://dog.ceo/api/breeds/image/random")
    const data = await res.json()

    img.src = data.message

}

btn.addEventListener("click", Fetchdata)