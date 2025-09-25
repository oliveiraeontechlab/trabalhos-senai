var nome, idade, altura, peso

function message() {
    window.alert('Você clicou em mim!')
}

function digitarinf() {
    var nome = window.prompt('Qual é seu nome?')
    var peso = window.prompt('Qual é seu peso?')
    window.alert(`Olá ${nome} seu peso é ${peso}!`)
}