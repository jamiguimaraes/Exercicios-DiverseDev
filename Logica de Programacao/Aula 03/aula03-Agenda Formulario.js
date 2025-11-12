const nomes = ["Ana Silva", "Bruno Costa", "Carla Mendes", "Diego Souza", "Elaine Rocha"];
const enderecos = [
  "Rua das Flores, 100 - Belém",
  "Av. Atlântica, 200 - Ananindeua",
  "Rua do Sol, 55 - Belo Horizonte",
  "Rua Central, 300 - Curitiba",
  "Travessa das Oliveiras, 22 - Joinville"
];
const telefones = ["(91) 4002-8922", "(92) 99876-5432", "(31) 98888-7777", "(41) 97777-6666", "(47) 96666-5555"];
const emails = ["ana@gmail.com", "bruno@hotmail.com", "carla@yahoo.com", "diego@outlook.com", "elaine@icloud.com"];

const form = document.getElementById("formContato");
const campoNome = document.getElementById("nome");
const campoEndereco = document.getElementById("endereco");
const campoTelefone = document.getElementById("telefone");
const campoEmail = document.getElementById("email");
const listaContatos = document.getElementById("listaContatos");


let contatos = JSON.parse(localStorage.getItem("contatos")) || [];


function exibirContatos() {
  listaContatos.innerHTML = "";
  contatos.forEach((contato, index) => {
    const div = document.createElement("div");
    div.classList.add("contato");
    div.innerHTML = `
      <strong>${contato.nome}</strong><br>
      📍 ${contato.endereco}<br>
      ☎️ ${contato.telefone}<br>
      ✉️ ${contato.email}<br>
      <button onclick="removerContato(${index})">🗑️ Excluir</button>
    `;
    listaContatos.appendChild(div);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const novoContato = {
    nome: campoNome.value.trim(),
    endereco: campoEndereco.value.trim(),
    telefone: campoTelefone.value.trim(),
    email: campoEmail.value.trim()
  };

  contatos.push(novoContato);
  localStorage.setItem("contatos", JSON.stringify(contatos));

  form.reset();
  exibirContatos();
});

function removerContato(index) {
  contatos.splice(index, 1);
  localStorage.setItem("contatos", JSON.stringify(contatos));
  exibirContatos();
}

if (contatos.length === 0) {
  for (let i = 0; i < nomes.length; i++) {
    contatos.push({
      nome: nomes[i],
      endereco: enderecos[i],
      telefone: telefones[i],
      email: emails[i]
    });
  }
  localStorage.setItem("contatos", JSON.stringify(contatos));
}

exibirContatos();
