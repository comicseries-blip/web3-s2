const pertanyaan = document.getElementById("pertanyaan")
const jawaban = document.getElementById("jawaban")
const loaders = document.getElementById("loaders")
const container = document.getElementById("container")

let init = 0

const botSay = (data) => {
    return [
        "Hallo, perkenalkan saya morX bot, siapa nama kamu?",
        `Hallo ${data?.nama}, berapa usia kamu?`,
        `ohh ${data?.usia}, hobi kamu apa ya?`,
        `wawww sama dong aku juga hobi ${data?.hobi} btw punya pacar ga?`,
        `ohhh ${data?.pacar}, ya udah kalo gitu udahan ya?`
    ]
}

pertanyaan.innerHTML = botSay()[0]

let usersData = []

function botStart() {
    if(jawaban.value.length < 1) return alert ("silahkan isi jawaban dulu")
    init++
    if (init === 1) {
        botDelay({ nama: jawaban.value })
    }
    else if (init === 2) {
        botDelay({ usia: jawaban.value })
    }
    else if (init === 3) {
        botDelay({ hobi: jawaban.value })
    }
    else if (init === 4) {
        botDelay({ pacar: jawaban.value })
    }
    else if (init === 5) {
        finishing()
        alert ("silahkan isi jawaban dulu")
    }
    else {
        botend()
    }
}
function botDelay(jawabanUser) {
    loaders.style.display = "block"
    container.style.filter = "blur(8px)"

    setTimeout(() => {
        pertanyaan.innerHTML = botSay(jawabanUser)[init]
        loaders.style.display = "none"
        container.style.filter = "none"
    }, [1000])

    usersData.push(jawaban.value)
    jawaban.value = ""
}

function finishing() {
    pertanyaan.innerHTML = `Thanx u ya ${usersData[0]} udh main ke morX bot, kali kali kita main ${usersData[3]} bareng ya!`
    jawaban.value = "siap thanks juga! "
}
function botend() {
    alert(`Terimakasih ${usersData[0]} sudah berkunjung!, anda akan di arahkan ke halaman utama.`)
    window.location.reload()
}
