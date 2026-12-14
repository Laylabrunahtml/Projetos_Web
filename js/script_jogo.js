let num_sorteado
let vidas
let ajudas
let dificuldade
let ultimoPalpite
let jogoAtivo = false
// INICIAR JOGO
function jogar() {
    let nivel = document.getElementById('nivel').value
    if (nivel === 'facil') {
        dificuldade = 20
        vidas = 2
        ajudas = 1
    } else if (nivel === 'medio') {
        dificuldade = 50
        vidas = 3
        ajudas = 2
    } else {
        dificuldade = 100
        vidas = 5
        ajudas = 3
    }

    num_sorteado = Math.floor(Math.random() * dificuldade) + 1

    ultimoPalpite = null
    jogoAtivo = true

    document.getElementById('jogo').style.display = 'block'

    // Atualizar informações
    document.getElementById('vidas').innerHTML = vidas
    document.getElementById('ajudas').innerHTML = ajudas

    document.getElementById('mensagem').innerHTML =
        `Descubra o número entre 1 e ${dificuldade}!`

    document.getElementById('resultado').innerHTML = ''

    document.getElementById('palpite').value = ''
    document.getElementById('palpite').max = dificuldade
    document.getElementById('palpite').disabled = false
}


// VERIFICAR PALPITE
function verificar() {

    if (!jogoAtivo) return
    let campo = document.getElementById('palpite')
    let palpite = Number(campo.value)
    if (
        campo.value === '' ||
        !Number.isInteger(palpite) ||
        palpite < 1 ||
        palpite > dificuldade
    ) {
        alert(`Digite um número inteiro entre 1 e ${dificuldade}!`)
        return
    }

    ultimoPalpite = palpite

    if (palpite === num_sorteado) {
        document.getElementById('mensagem').innerHTML =
            '🎉 Parabéns! Você acertou!'
        finalizarJogo(true)
    } else {
        vidas--
        document.getElementById('vidas').innerHTML = vidas
        if (palpite < num_sorteado) {
            document.getElementById('mensagem').innerHTML =
                '⬆️ Tente um número MAIOR!'
        } else {
            document.getElementById('mensagem').innerHTML =
                '⬇️ Tente um número MENOR!'
        }
        if (vidas === 0) {
            document.getElementById('mensagem').innerHTML =
                `😢 Fim de jogo! O número era ${num_sorteado}.`

            finalizarJogo(false)
        }
    }
    campo.value = ''
}


// ATUALIZAR QUANTIDADE DE AJUDAS
function consumirAjuda() {
    if (!jogoAtivo) return false
    if (ajudas <= 0) {
        alert('Você não possui mais ajudas disponíveis!')
        return false
    }
    ajudas--
    document.getElementById('ajudas').innerHTML = ajudas
    return true
}


// AJUDA 1 - MAIOR OU MENOR
function ajudaMaiorMenor() {
    if (!jogoAtivo) return
    if (ultimoPalpite === null) {
        alert('Faça uma tentativa antes de solicitar esta ajuda!')
        return
    }
    if (!consumirAjuda()) return
    let mensagem
    if (num_sorteado > ultimoPalpite) {
        mensagem = '💡 O número secreto é MAIOR que seu último palpite!'
    } else {
        mensagem = '💡 O número secreto é MENOR que seu último palpite!'
    }
    document.getElementById('resultado').innerHTML = mensagem
}


// AJUDA 2 - PAR OU ÍMPAR
function ajudaParImpar() {
    if (!consumirAjuda()) return
    let mensagem
    if (num_sorteado % 2 === 0) {
        mensagem = '💡 O número secreto é PAR!'
    } else {
        mensagem = '💡 O número secreto é ÍMPAR!'
    }
    document.getElementById('resultado').innerHTML = mensagem
}


// FINALIZAR JOGO
function finalizarJogo(venceu) {

    jogoAtivo = false
    document.getElementById('palpite').disabled = true
    if (venceu) {
        document.getElementById('resultado').innerHTML =
            '<h2>🏆 Você venceu!</h2>'
    } else {
        document.getElementById('resultado').innerHTML =
            '<h2>Fim de jogo!</h2>'
    }
}


// REINICIAR
function reiniciar() {
    document.getElementById('jogo').style.display = 'none'
}