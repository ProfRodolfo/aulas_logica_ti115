/*Receba dois números e retorne a soma entre eles.
Depois, crie outra função chamada multiplicacao que também receba dois números e retorne o resultado da multiplicação.
Teste as funções com diferentes valores. */

function soma (a, b){
    return a + b
}

function multiplicacao(a,b){
    return a * b
}

function divisao(abc, der){
    return abc + der
}

function subtração(z, r){
    return z - r
}
console.log(soma(5,7))
console.log(multiplicacao(5,7))
console.log(divisao(5,7))
console.log(subtração(5,7))

/*
Escreva uma função chamada caculadora  que retorna receba 2 numeros digitados pelos usuário e retorne 
uma alert com as a soma, subração, multiplicação e divisão desses número
*/

let valor1 = parseFloat(prompt("Digite o Valor 1: "));
let valor2 = parseFloat(prompt("Digite o Valor 2: "));
let soma

function calculadora (a, b){

    alert(`
            Soma = ${a + b} \n
            Subt = ${a - b} \n
            Mult = ${a * b} \n
            Divi = ${a / b} \n
        `)
        soma = a + b
    return
}

calculadora(valor1, valor2)

console.log(soma)
