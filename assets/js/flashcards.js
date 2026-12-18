// Flashcards com revisão espaçada (algoritmo do tipo SM-2).
// O progresso fica salvo no navegador do aluno (localStorage): sem login, sem servidor.

const CHAVE = "biochamps-flashcards-v1";
const NOVOS_POR_DIA = 20;
const DIA = 24 * 60 * 60 * 1000;

const progresso = {
  ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; } },
  salvar(p) { try { localStorage.setItem(CHAVE, JSON.stringify(p)); } catch { /* modo anônimo: segue sem salvar */ } },
};

// Ilustrações em SVG (assets/img/flashcards/...), embutidas na página para herdar as cores do tema
const _svgs = {};
function svg(caminho) {
  if (!caminho) return Promise.resolve("");
  _svgs[caminho] ??= fetch(`assets/img/flashcards/${caminho}`).then((r) => (r.ok ? r.text() : "")).catch(() => "");
  return _svgs[caminho];
}
async function preencherIlustracoes(raiz) {
  for (const el of raiz.querySelectorAll("[data-svg]")) el.innerHTML = await svg(el.dataset.svg);
}

function hojeISO() { return new Date().toISOString().slice(0, 10); }

function estadoDoBaralho(p, id) {
  p[id] ??= { cartoes: {}, novosHoje: { dia: hojeISO(), qtd: 0 } };
  if (p[id].novosHoje.dia !== hojeISO()) p[id].novosHoje = { dia: hojeISO(), qtd: 0 };
  return p[id];
}

function contar(baralho, est) {
  const agora = Date.now();
  let novos = 0, revisar = 0, aprendidos = 0;
  baralho.cartoes.forEach((_, i) => {
    const c = est.cartoes[i];
    if (!c) novos++;
    else if (c.vence <= agora) revisar++;
    if (c && c.intervalo >= 21) aprendidos++;
  });
  const novosLiberados = Math.max(0, Math.min(novos, NOVOS_POR_DIA - est.novosHoje.qtd));
  return { novos, revisar, aprendidos, novosLiberados, total: baralho.cartoes.length };
}

// Respostas: 0 = Errei, 1 = Difícil, 2 = Bom, 3 = Fácil
function agendar(c, resposta) {
  c = c ? { ...c } : { facilidade: 2.5, intervalo: 0, repeticoes: 0 };
  if (resposta === 0) {
    c.repeticoes = 0;
    c.intervalo = 0;
    c.facilidade = Math.max(1.3, c.facilidade - 0.2);
  } else {
    if (resposta === 1) {
      c.intervalo = Math.max(1, Math.round(c.intervalo * 1.2));
      c.facilidade = Math.max(1.3, c.facilidade - 0.15);
    } else if (resposta === 2) {
      c.intervalo = c.repeticoes === 0 ? 1 : c.repeticoes === 1 ? 3 : Math.round(c.intervalo * c.facilidade);
    } else {
      c.intervalo = c.repeticoes === 0 ? 4 : Math.round(Math.max(c.intervalo, 1) * c.facilidade * 1.3);
      c.facilidade += 0.15;
    }
    c.repeticoes++;
  }
  c.vence = Date.now() + c.intervalo * DIA;
  return c;
}

function rotuloIntervalo(c, resposta) {
  if (resposta === 0) return "agora";
  const d = agendar(c, resposta).intervalo;
  if (d < 30) return d === 1 ? "1 dia" : `${d} dias`;
  const m = Math.round(d / 30);
  return m === 1 ? "1 mês" : `${m} meses`;
}

async function carregarBaralhos() {
  const [fc, mat] = await Promise.all([
    fetch("data/flashcards.json", { cache: "no-cache" }).then((r) => r.json()),
    fetch("data/materiais.json", { cache: "no-cache" }).then((r) => r.json()),
  ]);
  return { baralhos: fc.baralhos, series: mat.series };
}

// Lista de baralhos
async function telaLista() {
  const { baralhos, series } = await carregarBaralhos();
  const p = progresso.ler();
  const alvo = document.getElementById("conteudo");
  const blocos = series.map((s) => {
    const lista = baralhos.filter((b) => b.serie === s.id);
    if (!lista.length) return "";
    const cartoes = lista.map((b) => {
      const k = contar(b, estadoDoBaralho(p, b.id));
      const pendentes = k.revisar + k.novosLiberados;
      const pct = Math.round((k.aprendidos / k.total) * 100);
      const tema = s.temas.find((t) => t.id === b.tema)?.nome ?? "";
      const anel = `conic-gradient(var(--menta) ${pct * 3.6}deg, rgba(255,255,255,.18) 0)`;
      return `
        <a class="deck" href="flashcards.html?b=${encodeURIComponent(b.id)}">
          <div class="deck-capa">
            <div class="deck-pilha" aria-hidden="true"><span></span><span></span><span data-svg="${esc(b.capa || "")}"></span></div>
            <div class="deck-info">
              <span class="deck-chip">${esc(s.nome)} · ${esc(tema)}</span>
              <h3>${esc(b.titulo)}</h3>
              <p>${esc(b.descricao)}</p>
            </div>
            <div class="deck-anel" style="background:${anel}"><span>${pct}%</span></div>
          </div>
          <div class="deck-corpo">
            <div class="deck-stats">
              <div><strong>${k.total}</strong><small>cartões</small></div>
              <div><strong>${k.novos}</strong><small>novos</small></div>
              <div><strong>${k.revisar}</strong><small>revisar</small></div>
              <div><strong>${k.aprendidos}</strong><small>dominados</small></div>
            </div>
            <span class="deck-botao ${pendentes ? "" : "ok"}">${pendentes ? `Estudar agora · ${pendentes} ${pendentes === 1 ? "cartão" : "cartões"}` : "Tudo em dia ✓"}</span>
          </div>
        </a>`;
    }).join("");
    return `<section class="tema-bloco"><h2>${esc(s.nome)}</h2><div class="decks">${cartoes}</div></section>`;
  }).join("");
  alvo.innerHTML = blocos || `<p class="vazio">Os primeiros baralhos chegam em breve.</p>`;
  preencherIlustracoes(alvo);
}

// Estudo de um baralho
async function telaEstudo(id) {
  const { baralhos } = await carregarBaralhos();
  const baralho = baralhos.find((b) => b.id === id);
  const alvo = document.getElementById("conteudo");
  document.querySelector(".cabecalho-pagina").hidden = true;
  if (!baralho) {
    alvo.innerHTML = `<p class="vazio">Baralho não encontrado. <a href="flashcards.html">Ver todos os baralhos</a>.</p>`;
    return;
  }
  document.title = `${baralho.titulo} · Flashcards · Biochamps`;

  const p = progresso.ler();
  const est = estadoDoBaralho(p, baralho.id);
  const agora = Date.now();
  const revisar = [], novos = [];
  baralho.cartoes.forEach((_, i) => {
    const c = est.cartoes[i];
    if (!c) novos.push(i);
    else if (c.vence <= agora) revisar.push(i);
  });
  const fila = [...embaralhar(revisar), ...novos.slice(0, Math.max(0, NOVOS_POR_DIA - est.novosHoje.qtd))];
  let feitos = 0;
  const inicial = fila.length;

  alvo.innerHTML = `
    <div class="estudo">
      <div class="estudo-topo">
        <a href="flashcards.html" class="voltar">‹ Baralhos</a>
        <strong>${esc(baralho.titulo)}</strong>
        <span id="restantes"></span>
      </div>
      <div class="barra"><span id="barra-sessao" style="width:0%"></span></div>
      <div id="area"></div>
    </div>`;
  const area = document.getElementById("area");

  function proximo() {
    document.getElementById("restantes").textContent = fila.length ? `${fila.length}` : "";
    document.getElementById("barra-sessao").style.width = `${inicial ? Math.round((feitos / (feitos + fila.length)) * 100) : 100}%`;
    if (!fila.length) return fim();
    const i = fila[0];
    const card = baralho.cartoes[i];
    const novo = !est.cartoes[i];
    area.innerHTML = `
      <button class="flashcard" id="flashcard" aria-live="polite">
        <span class="fc-inner">
          <span class="fc-face fc-frente">
            <span class="fc-tag">${novo ? "Novo" : "Revisão"}</span>
            ${card.img ? `<span class="fc-arte" data-svg="${esc(card.img)}" aria-hidden="true"></span>` : ""}
            <span class="fc-pergunta">${esc(card.f)}</span>
            <span class="fc-dica"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 11V5a2 2 0 0 1 4 0v6m0-2a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L3 15.5a1.8 1.8 0 0 1 3-2l3 3"/></svg>Toque para ver a resposta</span>
          </span>
          <span class="fc-face fc-verso">
            <span class="fc-tag">Resposta</span>
            ${card.img ? `<span class="fc-arte-mini" data-svg="${esc(card.img)}" aria-hidden="true"></span>` : ""}
            <span class="fc-mini">${esc(card.f)}</span>
            <span class="fc-resposta">${esc(card.v)}</span>
          </span>
        </span>
      </button>
      <div class="respostas" id="respostas" aria-hidden="true">
        ${["Errei", "Difícil", "Bom", "Fácil"].map((nome, r) => `
          <button class="resp r${r}" data-r="${r}" tabindex="-1"><strong>${nome}</strong><small>${rotuloIntervalo(est.cartoes[i], r)}</small></button>`).join("")}
      </div>`;
    preencherIlustracoes(area);
    const fc = document.getElementById("flashcard");
    fc.addEventListener("click", () => {
      if (fc.classList.contains("virado")) return;
      fc.classList.add("virado");
      const rs = document.getElementById("respostas");
      rs.classList.add("visivel");
      rs.setAttribute("aria-hidden", "false");
      rs.querySelectorAll(".resp").forEach((x) => x.removeAttribute("tabindex"));
    }, { once: false });
    document.getElementById("respostas").addEventListener("click", (e) => {
      const b = e.target.closest(".resp");
      if (!b) return;
      responder(i, Number(b.dataset.r), novo);
    });
  }

  function responder(i, r, novo) {
    est.cartoes[i] = agendar(est.cartoes[i], r);
    if (novo) est.novosHoje.qtd++;
    progresso.salvar(p);
    fila.shift();
    if (r === 0) fila.splice(Math.min(3, fila.length), 0, i); // volta daqui a pouco
    else feitos++;
    proximo();
  }

  function fim() {
    const k = contar(baralho, est);
    area.innerHTML = `
      <div class="fim">
        <div class="fim-icone">🎉</div>
        <h2>${inicial ? "Revisão de hoje concluída!" : "Você está em dia!"}</h2>
        <p>${inicial ? `Você revisou ${feitos} ${feitos === 1 ? "cartão" : "cartões"}. ` : ""}O site vai te lembrar dos próximos cartões no dia certo. ${k.novos ? `Ainda há ${k.novos} cartões novos para os próximos dias.` : ""}</p>
        <div class="botoes">
          <a class="botao" href="flashcards.html">Ver outros baralhos</a>
          ${baralho.material ? `<a class="botao secundario" href="material.html?id=${encodeURIComponent(linkMaterial(baralho.material).id)}">${MOSTRAR_SLIDES ? "Rever os slides" : "Ler a apostila"}</a>` : ""}
        </div>
      </div>`;
  }

  proximo();
}

function embaralhar(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const idBaralho = new URLSearchParams(location.search).get("b");
idBaralho ? telaEstudo(idBaralho) : telaLista();
