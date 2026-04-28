// ── Estado ──
let filtroStatus    = "todos";
let filtroUrgencia  = "todos";
let filtroAgente    = "Todos";
let filtroBusca     = "";
let sortCol         = "id";
let sortDir         = "desc";

// ── Inicializar ──
document.addEventListener("DOMContentLoaded", () => {
  preencherSelects();
  atualizar();

  document.getElementById("busca").addEventListener("input", e => {
    filtroBusca = e.target.value.toLowerCase();
    atualizar();
  });
  document.getElementById("sel-status").addEventListener("change", e => {
    filtroStatus = e.target.value;
    atualizar();
  });
  document.getElementById("sel-urgencia").addEventListener("change", e => {
    filtroUrgencia = e.target.value;
    atualizar();
  });
  document.getElementById("sel-agente").addEventListener("change", e => {
    filtroAgente = e.target.value;
    atualizar();
  });
  document.getElementById("btn-reset").addEventListener("click", resetFiltros);

  document.querySelectorAll("thead th[data-col]").forEach(th => {
    th.addEventListener("click", () => {
      const col = th.dataset.col;
      if (sortCol === col) sortDir = sortDir === "asc" ? "desc" : "asc";
      else { sortCol = col; sortDir = col === "id" ? "desc" : "asc"; }
      atualizar();
      document.querySelectorAll("thead th").forEach(t => t.classList.remove("sorted"));
      th.classList.add("sorted");
      th.textContent = th.textContent.replace(/ [▲▼]$/, "") + (sortDir === "asc" ? " ▲" : " ▼");
    });
  });
});

// ── Selects dinâmicos ──
function preencherSelects() {
  const sel = document.getElementById("sel-agente");
  agentes.forEach(a => {
    const opt = document.createElement("option");
    opt.value = a; opt.textContent = a;
    sel.appendChild(opt);
  });
}

// ── Filtrar ──
function filtrar() {
  return tickets.filter(t => {
    if (filtroStatus   !== "todos" && t.status   !== filtroStatus)   return false;
    if (filtroUrgencia !== "todos" && t.urgencia !== filtroUrgencia) return false;
    if (filtroAgente   !== "Todos" && t.responsavel !== filtroAgente) return false;
    if (filtroBusca && !t.assunto.toLowerCase().includes(filtroBusca) &&
        !t.cliente.toLowerCase().includes(filtroBusca) &&
        !String(t.id).includes(filtroBusca)) return false;
    return true;
  });
}

// ── Ordenar ──
function ordenar(lista) {
  return [...lista].sort((a, b) => {
    let va = a[sortCol], vb = b[sortCol];
    if (sortCol === "id") { va = +va; vb = +vb; }
    if (sortCol === "aberto_em") { va = new Date(va); vb = new Date(vb); }
    if (va < vb) return sortDir === "asc" ? -1 : 1;
    if (va > vb) return sortDir === "asc" ? 1 : -1;
    return 0;
  });
}

// ── KPIs ──
function calcularKPIs(lista) {
  const total   = tickets.length;
  const abertos = tickets.filter(t => t.status === "novo" || t.status === "aguardando").length;
  const resHoje = tickets.filter(t => t.status === "resolvido" && t.aberto_em.startsWith("2026-04-27")).length;
  const foraSLA = tickets.filter(t => t.sla === "atrasado").length;
  const criticos = tickets.filter(t => t.urgencia === "critica" && t.status !== "resolvido").length;
  document.getElementById("kpi-total").textContent    = total;
  document.getElementById("kpi-abertos").textContent  = abertos;
  document.getElementById("kpi-hoje").textContent     = resHoje;
  document.getElementById("kpi-sla").textContent      = foraSLA;
  document.getElementById("kpi-criticos").textContent = criticos;
}

// ── Renderizar tabela ──
function renderizar(lista) {
  const tbody = document.getElementById("corpo");
  const count = document.getElementById("count");
  count.textContent = `${lista.length} ticket${lista.length !== 1 ? "s" : ""}`;

  if (lista.length === 0) {
    tbody.innerHTML = `
      <tr><td colspan="8">
        <div class="empty-state">
          <div class="icon">🔍</div>
          <p>Nenhum ticket encontrado com os filtros selecionados.</p>
        </div>
      </td></tr>`;
    return;
  }

  const urgLabel = { baixa: "Baixa", media: "Média", alta: "Alta", critica: "Crítica" };
  const stLabel  = { novo: "Novo", aguardando: "Aguardando", resolvido: "Resolvido" };

  tbody.innerHTML = lista.map(t => `
    <tr>
      <td class="td-id">#${t.id}</td>
      <td class="td-assunto"><span title="${t.assunto}">${t.assunto}</span></td>
      <td class="td-date">${formatarData(t.aberto_em)}</td>
      <td class="td-agente${!t.responsavel ? " vazio" : ""}">${t.responsavel || "— sem agente"}</td>
      <td>${t.servico}</td>
      <td><span class="badge urg-${t.urgencia}">${urgLabel[t.urgencia]}</span></td>
      <td><span class="badge st-${t.status}">${stLabel[t.status]}</span></td>
      <td>
        <span class="sla-${t.sla}">
          ${t.sla === "no_prazo" ? "✓ No prazo" : "✗ Atrasado"}
        </span>
      </td>
    </tr>
  `).join("");
}

// ── Atualizar tudo ──
function atualizar() {
  const filtrados = filtrar();
  const ordenados = ordenar(filtrados);
  calcularKPIs();
  renderizar(ordenados);
  document.getElementById("footer-info").textContent =
    `Exibindo ${ordenados.length} de ${tickets.length} tickets`;
}

// ── Reset ──
function resetFiltros() {
  filtroStatus = "todos"; filtroUrgencia = "todos";
  filtroAgente = "Todos"; filtroBusca    = "";
  document.getElementById("busca").value         = "";
  document.getElementById("sel-status").value    = "todos";
  document.getElementById("sel-urgencia").value  = "todos";
  document.getElementById("sel-agente").value    = "Todos";
  atualizar();
}

// ── Formatar data ──
function formatarData(iso) {
  const d = new Date(iso);
  const hoje = new Date();
  const diff = Math.floor((hoje - d) / 60000);
  if (diff < 1)    return "agora";
  if (diff < 60)   return `${diff}min atrás`;
  if (diff < 1440) return `${Math.floor(diff/60)}h atrás`;
  return d.toLocaleDateString("pt-BR", { day:"2-digit", month:"2-digit" }) +
    " " + d.toLocaleTimeString("pt-BR", { hour:"2-digit", minute:"2-digit" });
}
