// Flashcards com revisão espaçada (inspirada no SM-2 do Anki).
// O progresso fica salvo no navegador do aluno (localStorage): sem login, sem servidor.

const CHAVE = "biochamps-flashcards-v1";
const NOVOS_POR_DIA = 20;
const DIA = 24 * 60 * 60 * 1000;

const progresso = {
  ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; } },
  salvar(p) { try { localStorage.setItem(CHAVE, JSON.stringify(p)); } catch { /* modo anônimo: segue sem salvar */ } },
};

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
      return `
        <a class="cartao baralho" href="flashcards.html?b=${encodeURIComponent(b.id)}">
          <span class="rotulo">${esc(s.nome)} · ${esc(tema)}</span>
          <h3>${esc(b.titulo)}</h3>
          <p>${esc(b.descricao)}</p>
          <div class="barra" aria-label="${pct}% aprendido"><span style="width:${pct}%"></span></div>
          <div class="baralho-numeros">
            <span>${k.total} cartões</span>
            <span class="${pendentes ? "pendente" : "em-dia"}">${pendentes ? `${pendentes} para hoje` : "Em dia ✓"}</span>
          </div>
        </a>`;
    }).join("");
    return `<section class="tema-bloco"><h2>${esc(s.nome)}</h2><div class="grade">${cartoes}</div></section>`;
  }).join("");
  alvo.innerHTML = blocos || `<p class="vazio">Os primeiros baralhos chegam em breve.</p>`;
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
        <span class="lado-rotulo">${novo ? "Novo" : "Revisão"}</span>
        <span class="pergunta">${esc(card.f)}</span>
        <span class="resposta" hidden>${esc(card.v)}</span>
        <span class="toque">Toque para ver a resposta</span>
      </button>
      <div class="respostas" id="respostas" hidden>
        ${["Errei", "Difícil", "Bom", "Fácil"].map((nome, r) => `
          <button class="resp r${r}" data-r="${r}"><strong>${nome}</strong><small>${rotuloIntervalo(est.cartoes[i], r)}</small></button>`).join("")}
      </div>`;
    const fc = document.getElementById("flashcard");
    fc.addEventListener("click", () => {
      if (fc.classList.contains("virado")) return;
      fc.classList.add("virado");
      fc.querySelector(".resposta").hidden = false;
      fc.querySelector(".toque").hidden = true;
      document.getElementById("respostas").hidden = false;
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
          ${baralho.material ? `<a class="botao secundario" href="material.html?id=${encodeURIComponent(baralho.material)}">Rever os slides</a>` : ""}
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
