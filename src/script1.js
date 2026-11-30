
/* ====== CONFIGURAÇÃO: preencha antes de publicar no domínio ======
   whatsapp: somente dígitos, com 55 + DDD, ex.: "5521912345678"
   instagram: usuário sem @, ex.: "tothambiental"                   */
const CONFIG = { whatsapp: "5521996336652", instagram: "tothambiental" };

/* ---------- links de contato ---------- */
function waLink(msg){
  return CONFIG.whatsapp ? "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg) : "#contato";
}
document.querySelectorAll("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa); });
if (CONFIG.instagram){
  const igUrl = "https://www.instagram.com/" + CONFIG.instagram + "/";
  document.querySelectorAll("[data-ig]").forEach(a => { a.href = igUrl; });
  const igBox = document.getElementById("info-ig");
  igBox.hidden = false;
  const igA = document.getElementById("info-ig-link");
  igA.href = igUrl; igA.textContent = "@" + CONFIG.instagram;
}
if (CONFIG.whatsapp){
  const box = document.getElementById("info-wa");
  box.hidden = false;
  const a = document.getElementById("info-wa-link");
  a.href = waLink("Olá, TOTH! Vim pelo site.");
  const d = CONFIG.whatsapp.replace(/^55/, "");
  a.textContent = "(" + d.slice(0,2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
}

/* ---------- triagem ---------- */
const ITENS = {
  diag:  ["Diagnóstico prévio", "Leitura da área, da atividade e da legislação aplicável antes de qualquer protocolo."],
  lic:   ["Licenciamento ambiental", "Definição do tipo de licença e condução do processo junto ao órgão competente."],
  eiv:   ["EIV/RIV", "Estudo de impacto de vizinhança, quando o porte ou o local exigem."],
  pgrcc: ["PGRCC", "Plano de resíduos da obra, da geração à destinação final."],
  pca:   ["PCA e RCA", "Controles ambientais da atividade e o relatório que os demonstra."],
  pcaop: ["PCA", "Plano de controle ambiental da atividade, com as medidas para operar dentro da norma."],
  pgrs:  ["PGRS", "Plano de gerenciamento dos resíduos sólidos da operação."],
  ras:   ["RAS e RAP", "Relatórios ambientais para atividades de menor impacto e primeira avaliação."],
  prad:  ["PRAD", "Plano para recuperar áreas degradadas e regularizar passivos."],
  flora: ["Censo florístico e inventário florestal", "Levantamento da vegetação, base para autorizar supressão."],
  adeq:  ["Plano de adequação", "Lista de pendências e cronograma para regularizar a atividade."],
  resp:  ["Resposta técnica ao órgão ambiental", "Análise da notificação ou do auto e montagem da resposta."],
  geo:   ["Georreferenciamento", "Levantamento e mapa do perímetro do imóvel, com coordenadas precisas e memorial descritivo, base para regularizar a propriedade."]
};
const LISTAS = {
  construcao: {
    novo:        ["diag","lic","eiv","pgrcc"],
    regularizar: ["adeq","lic"],
    notificado:  ["resp","adeq","lic"],
    vegetacao:   ["flora","prad","lic"]
  },
  industria: {
    novo:        ["diag","lic","pca","pgrs"],
    regularizar: ["adeq","lic","pcaop"],
    notificado:  ["resp","adeq","lic"],
    vegetacao:   ["flora","prad","lic"]
  },
  agro: {
    novo:        ["diag","lic","ras","prad","geo"],
    regularizar: ["adeq","lic","geo"],
    notificado:  ["resp","adeq","lic"],
    vegetacao:   ["flora","prad","lic"]
  }
};
const SETOR_LABEL = { construcao:"Construção", industria:"Indústria", agro:"Agronegócio" };
const SIT_LABEL = {
  novo:"vou iniciar ou ampliar", regularizar:"licença vencida ou ausente",
  notificado:"fui notificado ou multado", vegetacao:"há vegetação ou área degradada"
};

function montarLista(setor, sit){
  return LISTAS[setor][sit].slice();
}

const form = document.getElementById("triagem-form");
function renderTriagem(){
  const setor = form.elements.setor.value;
  const sit = form.elements.situacao.value;
  const chaves = montarLista(setor, sit);
  document.getElementById("res-titulo").textContent = SETOR_LABEL[setor] + ": por onde começar";
  const ol = document.getElementById("res-lista");
  ol.innerHTML = "";
  chaves.forEach(k => {
    const li = document.createElement("li");
    const box = document.createElement("div");
    const b = document.createElement("b"); b.textContent = ITENS[k][0];
    const s = document.createElement("span"); s.textContent = ITENS[k][1];
    box.appendChild(b); box.appendChild(s); li.appendChild(box); ol.appendChild(li);
  });
  const nomes = chaves.map(k => ITENS[k][0]).join(", ");
  const msg = "Olá, TOTH! Atuo em " + SETOR_LABEL[setor].toLowerCase() + " (" + SIT_LABEL[sit] + "). No site apareceram: " + nomes + ". Podemos conversar?";
  document.getElementById("res-wa").href = waLink(msg);
}
form.addEventListener("change", renderTriagem);
renderTriagem();

/* ---------- filtro de serviços ---------- */
const botoes = document.querySelectorAll(".filters button");
botoes.forEach(btn => btn.addEventListener("click", () => {
  botoes.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  document.querySelectorAll("#svc-grid .svc").forEach(card => {
    card.hidden = !(btn.dataset.f === "all" || card.dataset.c === btn.dataset.f);
  });
}));

/* ---------- curvas de nível no hero ---------- */
(function(){
  const hero = document.getElementById("hero");
  const cv = document.getElementById("contornos");
  const ctx = cv.getContext("2d");
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, dpr = 1;
  function ajustar(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function desenhar(t){
    ctx.clearRect(0, 0, W, H);
    const cx = W * (W < 700 ? 0.72 : 0.8), cy = H * 0.46;
    const passo = Math.max(W, H) * 0.028, n = 34;
    for (let i = 1; i <= n; i++){
      const base = i * passo;
      ctx.beginPath();
      for (let k = 0; k <= 120; k++){
        const a = k / 120 * Math.PI * 2;
        const ruido = Math.sin(a * 3 + i * 0.32 + t * 0.00022) * 0.09
                    + Math.sin(a * 5 - i * 0.21 + t * 0.00016) * 0.05
                    + Math.sin(a * 2 + t * 0.00010) * 0.12;
        const r = base * (1 + ruido * (0.35 + i * 0.035));
        const x = cx + Math.cos(a) * r * 1.25, y = cy + Math.sin(a) * r * 0.9;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const mestra = i % 5 === 0;
      ctx.strokeStyle = mestra ? "rgba(159,211,167,.34)" : "rgba(159,211,167,.15)";
      ctx.lineWidth = mestra ? 1.5 : 1;
      ctx.stroke();
    }
    if (W >= 700){ ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#FF6600"; ctx.fill(); } /* no celular a bolinha cairia sobre o texto */
  }
  function quadro(t){
    if (hero.getBoundingClientRect().bottom > 0) desenhar(t);
    requestAnimationFrame(quadro);
  }
  ajustar();
  window.addEventListener("resize", () => { ajustar(); desenhar(performance.now()); });
  if (reduz) desenhar(0); else requestAnimationFrame(quadro);
})();
