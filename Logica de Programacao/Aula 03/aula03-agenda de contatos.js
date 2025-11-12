const nomes = ["Ana Silva", "Bruno Costa", "Carla Mendes", "Diego Souza", "Elaine Rocha"];
const telefones = ["(91) 4002-8922", "(91) 99876-5432", "(31) 98888-7777", "(41) 97777-6666", "(47) 96666-5555"];
const enderecos = [
    "Rua das Flores, 100 - Belém",
    "Av. Atlântica, 200 - Ananindeua",
    "Rua do Sol, 55 - Belo Horizonte",
    "Rua Central, 300 - Curitiba",
    "Travessa das Oliveiras, 22 - Joinville"
];
const emails = ["ana@gmail.com", "bruno@hotmail.com", "carla@yahoo.com", "diego@outlook.com", "elaine@icloud.com"];


console.log("===== AGENDA DE CONTATOS =====");

for (let i = 0; i < nomes.length; i++) {
    console.log("\nContato " + (i + 1));
    console.log("Nome: " + nomes[i]);
    console.log("Telefone: " + telefones[i]);
    console.log("Endereço: " + enderecos[i]);
    console.log("E-mail: " + emails[i]);
}
