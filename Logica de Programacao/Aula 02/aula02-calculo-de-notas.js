
let notas = [7.5, 8.2, 6.9, 9.1];
let pesos = [2, 3, 1, 4];


let mediaAritmetica = notas.reduce((soma, nota) => soma + nota, 0) / notas.length;

let somaPesos = pesos.reduce((soma, peso) => soma + peso, 0);
let mediaPonderada = notas.reduce((soma, nota, i) => soma + nota * pesos[i], 0) / somaPesos;


let mediaAritmeticaArred = Math.round(mediaAritmetica);
let mediaPonderadaArred = Math.round(mediaPonderada);


let maiorNota = Math.max(...notas);
let menorNota = Math.min(...notas);


let diferenca = Math.abs(maiorNota - menorNota);


console.log("Notas:", notas);
console.log("Média Aritmética:", mediaAritmetica.toFixed(1));
console.log("Média Ponderada:", mediaPonderada.toFixed(2));
console.log("Médias Arredondadas -> Aritmética:", mediaAritmeticaArred, "| Ponderada:", mediaPonderadaArred);
console.log("Maior nota:", maiorNota);
console.log("Menor nota:", menorNota);
console.log("Diferença entre maior e menor:", diferenca.toFixed(2));
