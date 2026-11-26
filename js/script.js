const boneco = document.querySelector('#boneco')

let posicao = 0

document.addEventListener('keydown', controlar)

boneco.addEventListener('animationend', parar)

function controlar(evento) {
    if (evento.key == 'ArrowLeft' && posicao > 0) {
        posicao = posicao - 10
    }

if (evento.key == 'ArrowRight' && posicao < 500) {
    posicao = posicao + 10
}

if (evento.key == 'ArrowUp') {
    boneco.classList.add('pulando')
}

boneco.style.left = posicao + 'px'

}

function parar() {
    boneco.classList.remove('pulando')
}