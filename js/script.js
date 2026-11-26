const boneco = document.querySelector('#boneco')
const obstaculo = document.querySelector('#obstaculo')

let posicao = 0
let pulando = false

document.addEventListener('keydown', controlar)

boneco.addEventListener('animationend', parar)

function controlar(evento) {
    if (evento.key == 'ArrowLeft' && posicao > 0) {
        posicao = posicao - 10
    }

if (evento.key == 'ArrowRight' && posicao < 1800) {
    posicao = posicao + 10
}

if (evento.key == 'ArrowUp') {
    boneco.classList.add('pulando')
    pulando = true
}

boneco.style.left = posicao + 'px'

}

function parar() {
    boneco.classList.remove('pulando')
    pulando = false
}