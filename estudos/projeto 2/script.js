// =====================================
// 🗃️ SIMULAÇÃO DE BANCO DE DADOS LOCAL
// =====================================
let projetos = [
  {
    nome: "Campanha do Agasalho",
    descricao: "Arrecadação de roupas e cobertores para famílias carentes.",
    categoria: "Social"
  },
  {
    nome: "Educação para Todos",
    descricao: "Reforço escolar para crianças em situação de vulnerabilidade.",
    categoria: "Educação"
  },
  {
    nome: "Cuidando dos Animais",
    descricao: "Apoio a abrigos e resgate de animais de rua.",
    categoria: "Animais"
  },
  {
    nome: "ReciclaCidade",
    descricao: "Iniciativa para promover reciclagem e conscientização ambiental.",
    categoria: "Ambiental"
  }
];

let voluntarios = JSON.parse(localStorage.getItem("voluntarios")) || [];

// =====================================
// 🧩 FUNÇÃO PARA DEFINIR COR DAS BADGES
// =====================================
function corDaCategoria(categoria) {
  switch (categoria) {
    case "Social": return "#ff6b6b";
    case "Educação": return "#4dabf7";
    case "Animais": return "#51cf66";
    case "Ambiental": return "#82c91e";
    default: return "#adb5bd";
  }
}

// =====================================
// 🧱 EXIBE OS PROJETOS NA TELA
// =====================================
function carregarProjetos() {
  const lista = document.getElementById("listaProjetos");
  lista.innerHTML = "";
  
  projetos.forEach(proj => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${proj.nome} 
        <span class="badge" style="background:${corDaCategoria(proj.categoria)}">${proj.categoria}</span>
      </h3>
      <p>${proj.descricao}</p>
      <button onclick="participarProjeto('${proj.nome}')">Quero Ajudar</button>
    `;
    lista.appendChild(card);
  });
}

// =====================================
// 🧍 CADASTRO DE VOLUNTÁRIO
// =====================================
document.getElementById("formVoluntario").addEventListener("submit", function(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const interesse = document.getElementById("interesse").value.trim();

  if (!nome || !email || !interesse) {
    alert("⚠️ Preencha todos os campos antes de enviar!");
    return;
  }

  const novoVoluntario = { nome, email, interesse };
  voluntarios.push(novoVoluntario);

  // Salva localmente (simulando banco)
  localStorage.setItem("voluntarios", JSON.stringify(voluntarios));

  alert(`✅ Obrigado por se cadastrar, ${nome}!`);
  this.reset();
  mostrarVoluntarios();
});

// =====================================
// 📋 MOSTRA VOLUNTÁRIOS NA TELA
// =====================================
function mostrarVoluntarios() {
  const lista = document.getElementById("listaVoluntarios");
  lista.innerHTML = "";
  voluntarios.forEach(v => {
    const item = document.createElement("li");
    item.textContent = `${v.nome} - ${v.interesse}`;
    lista.appendChild(item);
  });
}

// =====================================
// 🤝 INTERAÇÃO COM PROJETOS
// =====================================
function participarProjeto(nomeProjeto) {
  alert(`💚 Você se interessou pelo projeto "${nomeProjeto}". Obrigado pela ajuda!`);
}

// =====================================
// 🚀 INICIALIZAÇÃO DO SISTEMA
// =====================================
carregarProjetos();
mostrarVoluntarios();
