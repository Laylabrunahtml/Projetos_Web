function Jogar(){
    event.preventDefault()
    let nivel = document.getElementById('nivel'.value )
alert(nivel)
let dificuldade

if(nivel === 'facil'){
    dificuldade = 20
}else if(nivel === 'medio'){
    dificuldade = 50
}else{
    dificuldade = 100
}

}