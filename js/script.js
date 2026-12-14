const TOTAL_VAGAS = 20;

const TABELA_TARIFAS = {
  carro: { nome: "Carro", fixo: 12, extraPorHora: 3 },
  moto: { nome: "Moto", fixo: 7, extraPorHora: 2 },
  caminhao: { nome: "Caminhão", fixo: 25, extraPorHora: 5 },
};

const formEntrada = document.getElementById("form-entrada");
const inputPlaca = document.getElementById("input-placa");
const selectTipo = document.getElementById("select-tipo");
const inputHoras = document.getElementById("input-horas");
const listaVeiculosEl = document.getElementById("lista-veiculos");

const vagasDisponiveisEl = document.getElementById("vagas-disponiveis");
const veiculosGuardadosEl = document.getElementById("veiculos-guardados");
const valoresObtidosEl = document.getElementById("valores-obtidos");
const contadorVagasTextoEl = document.getElementById("contador-vagas-texto");

let veiculosAtivos = [];
let totalArrecadado = 0;

function calcularValor(tipo, horas) {
  const tarifa = TABELA_TARIFAS[tipo];
  if (!tarifa) return 0;

  if (horas <= 2) {
    return tarifa.fixo;
  }

  // Arredonda horas extras para cima (ex.: 2.5h -> 1 hora extra; 3h -> 1 hora extra)
  const horasExtras = Math.ceil(horas - 2);
  return tarifa.fixo + horasExtras * tarifa.extraPorHora;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function atualizarPainel() {
  const guardados = veiculosAtivos.length;
  const disponiveis = Math.max(0, TOTAL_VAGAS - guardados);

  vagasDisponiveisEl.textContent = disponiveis;
  veiculosGuardadosEl.textContent = guardados;
  valoresObtidosEl.textContent = formatarMoeda(totalArrecadado);
  contadorVagasTextoEl.textContent = `Total de vagas: ${TOTAL_VAGAS}`;

  listaVeiculosEl.innerHTML = "";

  if (veiculosAtivos.length === 0) {
    listaVeiculosEl.innerHTML = `
      <p class="vazio">Nenhum veículo estacionado no momento.</p>
    `;
    return;
  }

  veiculosAtivos.forEach((veiculo) => {
    const tarifa = TABELA_TARIFAS[veiculo.tipo];
    const valorCobrado = calcularValor(veiculo.tipo, veiculo.horas);

    const card = document.createElement("div");
    card.className = "veiculo-card";

    card.innerHTML = `
      <div class="veiculo-info">
        <div class="veiculo-topo">
          <strong>${veiculo.placa}</strong>
          <span class="badge-tipo">${tarifa.nome}</span>
        </div>
        <span class="veiculo-detalhe">Tempo estimado: ${veiculo.horas}h</span>
      </div>
      <div class="veiculo-acoes">
        <span class="valor-estimado">${formatarMoeda(valorCobrado)}</span>
        <button type="button" class="btn-encerrar" data-id="${veiculo.id}">
          Encerrar e Cobrar
        </button>
      </div>
    `;

    const btnEncerrar = card.querySelector(".btn-encerrar");
    btnEncerrar.addEventListener("click", () => {
      totalArrecadado += valorCobrado;
      veiculosAtivos = veiculosAtivos.filter((item) => item.id !== veiculo.id);
      atualizarPainel();
    });

    listaVeiculosEl.appendChild(card);
  });
}

formEntrada.addEventListener("submit", (event) => {
  event.preventDefault();

  if (veiculosAtivos.length >= TOTAL_VAGAS) {
    alert("Estacionamento lotado! Não há vagas disponíveis no momento.");
    return;
  }

  const placa = inputPlaca.value.trim().toUpperCase();
  const tipo = selectTipo.value;
  const horas = parseFloat(inputHoras.value);

  if (!placa || isNaN(horas) || horas <= 0) return;

  veiculosAtivos.push({
    id: Date.now() + Math.random(),
    placa,
    tipo,
    horas,
  });

  inputPlaca.value = "";
  inputHoras.value = "2";
  inputPlaca.focus();

  atualizarPainel();
});

atualizarPainel();