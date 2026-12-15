// Mapas mentais: ramos que abrem e fecham ao toque, pensados para a tela do celular.

const CORES_RAMOS = ["#3815E8", "#1C8D70", "#D6336C", "#E07A00", "#0E7CC2", "#7048E8"];

const _svgMapa = {};
function svgMapa(caminho) {
  if (!caminho) return Promise.resolve("");
  _svgMapa[caminho] ??= fetch(`assets/img/flashcards/${caminho}`).then((r) => (r.ok ? r.text() : "")).catch(() => "");
  return _svgMapa[caminho];
}
async function ilustrar(raiz) {
  for (const el of raiz.querySelectorAll("[data-svg]")) el.innerHTML = await svgMapa(el.dataset.svg);
}

function contarItens(no) {
  return (no.filhos || []).reduce((t, f) => t + 1 + contarItens(f), 0);
}

const SETA = `<svg class="seta" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;

function desenharNo(no) {
  const nota = no.n ? `<span class="no-nota">${esc(no.n)}</span>` : "";
  if (!no.filhos?.length) {
    return `<li class="no"><div class="no-folha"><span class="no-titulo">${esc(no.t)}</span>${nota}</div></li>`;
  }
  return `
    <li class="no">
      <details class="no-grupo">
        <summary><span class="no-texto"><span class="no-titulo">${esc(no.t)}</span>${nota}</span><span class="no-qtd">${no.filhos.length}</span>${SETA}</summary>
        <ul class="nos">${no.filhos.map(desenharNo).join("")}</ul>
      </details>
    </li>`;
}

async function carregarMapas() {
  const [mp, mat] = await Promise.all([
    fetch("data/mapas.json", { cache: "no-cache" }).then((r) => r.json()),
    fetch("data/materiais.json", { cache: "no-cache" }).then((r) => r.json()),
  ]);
  return { mapas: mp.mapas, series: mat.series };
}

async function telaListaMapas() {
  const { mapas, series } = await carregarMapas();
  const alvo = document.getElementById("conteudo");
  const blocos = series.map((s) => {
    const lista = mapas.filter((m) => m.serie === s.id);
    if (!lista.length) return "";
    return `<section class="tema-bloco"><h2>${esc(s.nome)}</h2><div class="decks">${lista.map((m) => {
      const tema = s.temas.find((t) => t.id === m.tema)?.nome ?? "";
      return `
        <a class="deck deck-mapa" href="mapas.html?m=${encodeURIComponent(m.id)}">
          <div class="deck-capa">
            <div class="mapa-mini" aria-hidden="true"><span class="mm-centro" data-svg="${esc(m.capa || "")}"></span>${m.ramos.map((_, i) => `<i style="--i:${i};--n:${m.ramos.length};--cor:${CORES_RAMOS[i % CORES_RAMOS.length]}"></i>`).join("")}</div>
            <div class="deck-info">
              <span class="deck-chip">${esc(s.nome)} · ${esc(tema)}</span>
              <h3>${esc(m.titulo)}</h3>
              <p>${esc(m.descricao)}</p>
            </div>
          </div>
          <div class="deck-corpo">
            <div class="deck-stats deck-stats-3">
              <div><strong>${m.ramos.length}</strong><small>ramos</small></div>
              <div><strong>${m.ramos.reduce((t, r) => t + 1 + contarItens(r), 0)}</strong><small>conceitos</small></div>
              <div><strong>${m.baralho ? "✓" : "–"}</strong><small>flashcards</small></div>
            </div>
            <span class="deck-botao">Abrir o mapa</span>
          </div>
        </a>`;
    }).join("")}</div></section>`;
  }).join("");
  alvo.innerHTML = blocos || `<p class="vazio">Os primeiros mapas chegam em breve.</p>`;
  ilustrar(alvo);
}

async function telaMapa(id) {
  const { mapas, series } = await carregarMapas();
  const mapa = mapas.find((m) => m.id === id);
  const alvo = document.getElementById("conteudo");
  document.querySelector(".cabecalho-pagina").hidden = true;
  if (!mapa) {
    alvo.innerHTML = `<p class="vazio">Mapa não encontrado. <a href="mapas.html">Ver todos os mapas</a>.</p>`;
    return;
  }
  document.title = `${mapa.titulo} · Mapas mentais · Biochamps`;
  const serie = series.find((s) => s.id === mapa.serie);
  const tema = serie?.temas.find((t) => t.id === mapa.tema)?.nome ?? "";

  alvo.innerHTML = `
    <div class="mapa">
      <a href="mapas.html" class="voltar">‹ Mapas</a>
      <div class="mapa-raiz">
        <span class="mapa-raiz-arte" data-svg="${esc(mapa.capa || "")}" aria-hidden="true"></span>
        <div>
          <span class="deck-chip">${esc(serie?.nome ?? "")} · ${esc(tema)}</span>
          <h1>${esc(mapa.titulo)}</h1>
        </div>
      </div>
      <div class="mapa-acoes">
        <span>Toque em um ramo para abrir</span>
        <button class="mapa-tudo" id="mapa-tudo" aria-pressed="false">Abrir tudo</button>
      </div>
      <ol class="ramos">
        ${mapa.ramos.map((r, i) => `
          <li class="ramo" style="--cor:${CORES_RAMOS[i % CORES_RAMOS.length]}">
            <details>
              <summary>
                <span class="ramo-arte" data-svg="${esc(r.img || "")}" aria-hidden="true"></span>
                <span class="ramo-texto"><strong>${esc(r.t)}</strong><small>${contarItens(r)} conceitos</small></span>
                ${SETA}
              </summary>
              <ul class="nos">${(r.filhos || []).map(desenharNo).join("")}</ul>
            </details>
          </li>`).join("")}
      </ol>
      <div class="botoes mapa-links">
        ${mapa.baralho ? `<a class="botao" href="flashcards.html?b=${encodeURIComponent(mapa.baralho)}">Estudar com flashcards</a>` : ""}
        ${mapa.material ? `<a class="botao secundario" href="material.html?id=${encodeURIComponent(mapa.material)}">Ver os slides</a>` : ""}
      </div>
    </div>`;
  ilustrar(alvo);

  const botao = document.getElementById("mapa-tudo");
  botao.addEventListener("click", () => {
    const abrir = botao.getAttribute("aria-pressed") !== "true";
    alvo.querySelectorAll(".mapa details").forEach((d) => (d.open = abrir));
    botao.setAttribute("aria-pressed", String(abrir));
    botao.textContent = abrir ? "Fechar tudo" : "Abrir tudo";
  });
}

const idMapa = new URLSearchParams(location.search).get("m");
idMapa ? telaMapa(idMapa) : telaListaMapas();
