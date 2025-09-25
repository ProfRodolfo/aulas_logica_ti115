// 2. Contagem Regressiva
// Mostre os números de 5 até 1.

// let n = 5; 

// while (n>=0){
//     console.log(n); 
//     n-- ;
// }

// do {
//     console.log(n); 
//     n-- ;
// }while (n>=0)


let soma = 0;

for (let n = 1; n <= 5; n++) {
  soma += n;
}
console.log("Total:", soma);