let contador = 0
let soma = 0
let nota =  Number (prompt("Insira uma nota (coloque um número negativo para a realização da média):"));
let media = 0

while (nota >= 0 && nota <= 10){
    nota = Number (prompt("Insira uma nota (coloque um número negativo para a realização da média):"));
    soma = soma + nota
    contador = contador + 1
}
if (contador > 0){
    media = soma / contador;
    alert ("A soma total é: " + soma +  "\n A quantidade de notas é: " + contador + "\n A média das notas é: " + media.toFixed(2))
}