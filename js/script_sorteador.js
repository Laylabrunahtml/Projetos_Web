function sortear(){
  event.preventDefault()
  let inicio = Number(document.getElementById('num_inicial').value)
  let final = Number(document.getElementById('num_final').value)
  let num_sorteado = Math.floor(Math.random() * (final - inicio)) + inicio

  document.getElementById('sorteado').innerHTML = 'Número sorteado: ' + num_sorteado
}