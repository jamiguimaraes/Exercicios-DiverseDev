let peso = prompt("Digite seu peso em quilograma (use ponto para decimal):");
let altura = prompt("Digite sua altura em metros (use ponto para decimal):");

let imc = peso / (altura * altura);

console.log("Seu IMC é: " + imc);

if (imc < 18.5) {
    console.log("Abaixo do peso");
} else if (imc < 25) {
    console.log("Peso normal");
} else if (imc < 30) {
    console.log("Sobrepeso");
} else if (imc < 35) {
    console.log("Obesidade grau I");
} else if (imc < 40) {
    console.log("Obesidade grau II");
} else {
    console.log("Obesidade grau III");
}