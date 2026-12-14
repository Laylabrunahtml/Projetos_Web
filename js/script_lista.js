const CATEGORIAS = [
  "Limpeza",
  "Frutas",
  "Mercearia",
  "Congelados",
  "Padaria",
  "Bebidas",
  "Outros"
];

const formItem = document.getElementById("form-item");
const produtoInput = document.getElementById("produto-input");
const categoriaSelect = document.getElementById("categoria-select");
const categoriasContainer = document.getElementById("categorias-container");

// Estado da lista: cada item tem { id, nome, categoria, comprado }
let itens = [];

function renderizarListas() {
  categoriasContainer.innerHTML = "";

  CATEGORIAS.forEach((categoria) => {
    const itensDaCategoria = itens.filter((item) => item.categoria === categoria);

    const card = document.createElement("article");
    card.className = "categoria-card";

    const header = document.createElement("div");
    header.className = "categoria-header";

    const titulo = document.createElement("h2");
    titulo.className = "categoria-titulo";
    titulo.textContent = categoria;

    const contador = document.createElement("span");
    contador.className = "categoria-contador";
    contador.textContent = `(${itensDaCategoria.length})`;

    header.appendChild(titulo);
    header.appendChild(contador);

    const listaOrdenada = document.createElement("ol");
    listaOrdenada.className = "lista-itens";

    if (itensDaCategoria.length === 0) {
      const vazio = document.createElement("li");
      vazio.className = "lista-vazia";
      vazio.textContent = "Nenhum item nesta categoria.";
      listaOrdenada.appendChild(vazio);
    } else {
      itensDaCategoria.forEach((item) => {
        const li = document.createElement("li");
        li.className = `item-linha ${item.comprado ? "item-comprado" : ""}`;

        const esquerda = document.createElement("div");
        esquerda.className = "item-esquerda";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "item-checkbox";
        checkbox.checked = item.comprado;
        checkbox.ariaLabel = `Marcar ${item.nome} como comprado`;
        checkbox.addEventListener("change", () => alternarComprado(item.id));

        const spanNome = document.createElement("span");
        spanNome.className = "item-nome";
        spanNome.textContent = item.nome;

        esquerda.appendChild(checkbox);
        esquerda.appendChild(spanNome);

        const btnExcluir = document.createElement("button");
        btnExcluir.type = "button";
        btnExcluir.className = "btn-remover";
        btnExcluir.textContent = "✕";
        btnExcluir.title = "Excluir item";
        btnExcluir.ariaLabel = `Excluir ${item.nome}`;
        btnExcluir.addEventListener("click", () => removerItem(item.id));

        li.appendChild(esquerda);
        li.appendChild(btnExcluir);
        listaOrdenada.appendChild(li);
      });
    }

    card.appendChild(header);
    card.appendChild(listaOrdenada);
    categoriasContainer.appendChild(card);
  });
}

function adicionarItem(event) {
  event.preventDefault();

  const nomeFormatado = produtoInput.value.trim();
  const categoriaEscolhida = categoriaSelect.value;

  if (!nomeFormatado) return;

  const novoItem = {
    id: Date.now() + Math.random(),
    nome: nomeFormatado,
    categoria: categoriaEscolhida,
    comprado: false
  };

  itens.push(novoItem);
  renderizarListas();

  produtoInput.value = "";
  produtoInput.focus();
}

function alternarComprado(id) {
  itens = itens.map((item) =>
    item.id === id ? { ...item, comprado: !item.comprado } : item
  );
  renderizarListas();
}

function removerItem(id) {
  itens = itens.filter((item) => item.id !== id);
  renderizarListas();
}

formItem.addEventListener("submit", adicionarItem);

// Renderiza as categorias logo ao carregar a página
renderizarListas();