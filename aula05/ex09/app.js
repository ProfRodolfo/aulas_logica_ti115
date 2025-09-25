/*Enunciado:
Crie uma função chamada saudacao que recebe um nome como parâmetro e retorna uma mensagem de boas-vindas no formato: "Olá, nome! Seja bem-vindo(a)!".
Depois, teste a função chamando-a com o seu próprio nome. */

function saudacao(nome) {
    return console.log("Olá, " + nome + " ! Seja bem-vindo(a)!!");
}

const usuario = prompt("Digite seu nome!");
saudacao(usuario);
saudacao("Inácio K. Brito");
saudacao("Relan T. Bacol ");