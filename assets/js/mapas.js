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
  document.body.classList.add("modo-mapa");

  alvo.innerHTML = `
    <div class="mapa">
      <div class="mapa-cabeca">
        <a href="mapas.html" class="voltar">‹ Mapas</a>
        <div class="segmentos mapa-modos" role="group" aria-label="Modo de ver">
          <button class="segmento" data-modo="mapa" aria-pressed="true">Mapa</button>
          <button class="segmento" data-modo="lista" aria-pressed="false">Lista</button>
        </div>
      </div>
      <div id="vista"></div>
      <div class="botoes mapa-links">
        ${mapa.baralho ? `<a class="botao" href="flashcards.html?b=${encodeURIComponent(mapa.baralho)}">Estudar com flashcards</a>` : ""}
        ${mapa.material ? `<a class="botao secundario" href="material.html?id=${encodeURIComponent(linkMaterial(mapa.material).id)}">${linkMaterial(mapa.material).rotulo}</a>` : ""}
      </div>
    </div>`;

  const vista = document.getElementById("vista");
  const modos = alvo.querySelector(".mapa-modos");
  modos.addEventListener("click", (e) => {
    const b = e.target.closest(".segmento");
    if (!b) return;
    modos.querySelectorAll(".segmento").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    b.dataset.modo === "mapa" ? vistaRadial(mapa, vista) : vistaLista(mapa, serie, tema, vista);
  });
  vistaRadial(mapa, vista);
}

// ---------- Modo lista (árvore vertical) ----------
function vistaLista(mapa, serie, tema, vista) {
  vista.innerHTML = `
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
    </ol>`;
  ilustrar(vista);
  const botao = document.getElementById("mapa-tudo");
  botao.addEventListener("click", () => {
    const abrir = botao.getAttribute("aria-pressed") !== "true";
    vista.querySelectorAll("details").forEach((d) => (d.open = abrir));
    botao.setAttribute("aria-pressed", String(abrir));
    botao.textContent = abrir ? "Fechar tudo" : "Abrir tudo";
  });
}

// ---------- Modo mapa (tema no centro, ramos para os dois lados) ----------
const NS = "http://www.w3.org/2000/svg";
const medidor = document.createElement("canvas").getContext("2d");

function quebrarTexto(texto, fonte, largura) {
  medidor.font = fonte;
  const linhas = [];
  let atual = "";
  for (const palavra of texto.split(" ")) {
    const teste = atual ? `${atual} ${palavra}` : palavra;
    if (medidor.measureText(teste).width > largura && atual) { linhas.push(atual); atual = palavra; }
    else atual = teste;
  }
  if (atual) linhas.push(atual);
  return { linhas, largura: Math.max(...linhas.map((l) => medidor.measureText(l).width)) };
}

function prepararArvore(mapa) {
  let seq = 0;
  const montar = (no, nivel, cor, lado) => ({
    id: seq++, t: no.t, n: no.n, img: no.img, nivel, cor, lado, aberto: nivel === 0,
    filhos: (no.filhos || []).map((f) => montar(f, nivel + 1, cor, lado)),
  });
  const metade = Math.ceil(mapa.ramos.length / 2);
  const raiz = { id: seq++, t: mapa.titulo, img: mapa.capa, nivel: 0, aberto: true, filhos: [] };
  raiz.filhos = mapa.ramos.map((r, i) => {
    const no = montar(r, 1, CORES_RAMOS[i % CORES_RAMOS.length], i < metade ? 1 : -1);
    no.aberto = false;
    return no;
  });
  return raiz;
}

const ESTILO = {
  0: { fonte: "800 22px Archivo, Arial, sans-serif", linha: 26, max: 150, px: 22, py: 18 },
  1: { fonte: "800 16px Archivo, Arial, sans-serif", linha: 20, max: 150, px: 14, py: 10 },
  2: { fonte: "700 14px 'Open Sans', Arial, sans-serif", linha: 18, max: 160, px: 12, py: 8 },
  3: { fonte: "600 13px 'Open Sans', Arial, sans-serif", linha: 17, max: 170, px: 10, py: 7 },
};
const estiloDe = (nivel) => ESTILO[Math.min(nivel, 3)];

function medir(no) {
  const e = estiloDe(no.nivel);
  const { linhas, largura } = quebrarTexto(no.t, e.fonte, e.max);
  no.linhas = linhas;
  const temArte = no.nivel <= 1 && no.img;
  const arte = no.nivel === 0 ? 56 : 30;
  if (no.nivel === 0) {
    no.w = Math.max(largura, arte) + e.px * 2;
    no.h = (temArte ? arte + 8 : 0) + linhas.length * e.linha + e.py * 2;
  } else {
    no.w = largura + e.px * 2 + (temArte ? arte + 8 : 0) + (no.filhos.length ? 22 : 0) + (no.n && !no.filhos.length ? 18 : 0);
    no.h = Math.max(linhas.length * e.linha, temArte ? arte : 0) + e.py * 2;
  }
  no.filhos.forEach(medir);
}

const GAP_Y = 12, GAP_X = 46;
function alturaSub(no) {
  if (!no.aberto || !no.filhos.length) return no.h;
  const soma = no.filhos.reduce((t, f) => t + alturaSub(f), 0) + GAP_Y * (no.filhos.length - 1);
  return Math.max(no.h, soma);
}
function posicionar(no, x, yCentro, lado) {
  no.x = x; no.y = yCentro;
  if (!no.aberto || !no.filhos.length) return;
  const total = no.filhos.reduce((t, f) => t + alturaSub(f), 0) + GAP_Y * (no.filhos.length - 1);
  let y = yCentro - total / 2;
  for (const f of no.filhos) {
    const h = alturaSub(f);
    const fx = x + lado * (no.w / 2 + GAP_X + f.w / 2);
    posicionar(f, fx, y + h / 2, lado);
    y += h + GAP_Y;
  }
}
function layout(raiz) {
  raiz.x = 0; raiz.y = 0;
  for (const lado of [1, -1]) {
    const ramos = raiz.filhos.filter((r) => r.lado === lado);
    const total = ramos.reduce((t, r) => t + alturaSub(r), 0) + GAP_Y * 2 * Math.max(0, ramos.length - 1);
    let y = -total / 2;
    for (const r of ramos) {
      const h = alturaSub(r);
      posicionar(r, lado * (raiz.w / 2 + GAP_X * 1.4 + r.w / 2), y + h / 2, lado);
      y += h + GAP_Y * 2;
    }
  }
}

function el(tag, attrs = {}, pai) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (pai) pai.append(e);
  return e;
}

function vistaRadial(mapa, vista) {
  const raiz = prepararArvore(mapa);
  vista.innerHTML = `
    <div class="mm-palco" id="mm-palco">
      <svg class="mm-svg" id="mm-svg"><g id="mm-camada"><g id="mm-linhas"></g><g id="mm-nos"></g></g></svg>
      <div class="mm-controles">
        <button id="mm-abrir" aria-label="Abrir todos os ramos">Abrir tudo</button>
        <span class="mm-zoom">
          <button id="mm-menos" aria-label="Afastar">−</button>
          <button id="mm-mais" aria-label="Aproximar">+</button>
          <button id="mm-centro" aria-label="Ver o mapa inteiro">⤢</button>
        </span>
      </div>
      <p class="mm-dica" id="mm-dica">Toque nos ramos para abrir · arraste e use dois dedos para dar zoom</p>
      <div class="mm-nota" id="mm-nota" hidden><strong></strong><span></span><button aria-label="Fechar">×</button></div>
    </div>`;

  const palco = document.getElementById("mm-palco");
  const camada = document.getElementById("mm-camada");
  const gLinhas = document.getElementById("mm-linhas");
  const gNos = document.getElementById("mm-nos");
  const nota = document.getElementById("mm-nota");
  const vis = { x: 0, y: 0, k: 1 };
  const aplicar = (anim) => {
    camada.style.transition = anim ? "transform .35s ease" : "none";
    camada.style.transform = `translate(${vis.x}px, ${vis.y}px) scale(${vis.k})`;
  };

  function visiveis(no, lista = []) {
    lista.push(no);
    if (no.aberto) no.filhos.forEach((f) => visiveis(f, lista));
    return lista;
  }

  function ajustar(anim = true) {
    const nos = visiveis(raiz);
    const minX = Math.min(...nos.map((n) => n.x - n.w / 2)), maxX = Math.max(...nos.map((n) => n.x + n.w / 2));
    const minY = Math.min(...nos.map((n) => n.y - n.h / 2)), maxY = Math.max(...nos.map((n) => n.y + n.h / 2));
    const W = palco.clientWidth, H = palco.clientHeight, m = 14, topo = 58;
    vis.k = Math.min(1.1, (W - m * 2) / (maxX - minX), (H - topo - m * 2) / (maxY - minY));
    vis.x = W / 2 - ((minX + maxX) / 2) * vis.k;
    vis.y = topo + (H - topo) / 2 - ((minY + maxY) / 2) * vis.k;
    aplicar(anim);
  }

  // Depois de abrir um ramo, desloca (e se preciso afasta) para que ele e seus filhos caibam na tela
  function mostrarRamo(no) {
    const grupo = [no, ...(no.aberto ? no.filhos : [])];
    const minX = Math.min(...grupo.map((n) => n.x - n.w / 2)), maxX = Math.max(...grupo.map((n) => n.x + n.w / 2));
    const minY = Math.min(...grupo.map((n) => n.y - n.h / 2)), maxY = Math.max(...grupo.map((n) => n.y + n.h / 2));
    const W = palco.clientWidth, H = palco.clientHeight, m = 14, topo = 58, base = nota.hidden ? 14 : 110;
    const k = Math.min(vis.k, (W - m * 2) / (maxX - minX), (H - topo - base) / (maxY - minY));
    const kFinal = Math.max(k, 0.35);
    let x = vis.x * (kFinal / vis.k) + (W / 2) * (1 - kFinal / vis.k);
    let y = vis.y * (kFinal / vis.k) + (H / 2) * (1 - kFinal / vis.k);
    const esq = minX * kFinal + x, dir = maxX * kFinal + x, cima = minY * kFinal + y, baixo = maxY * kFinal + y;
    if (esq < m) x += m - esq; else if (dir > W - m) x -= dir - (W - m);
    if (cima < topo) y += topo - cima; else if (baixo > H - base) y -= baixo - (H - base);
    vis.k = kFinal; vis.x = x; vis.y = y;
    aplicar(true);
  }

  async function desenhar() {
    medir(raiz);
    layout(raiz);
    gLinhas.innerHTML = "";
    gNos.innerHTML = "";
    const nos = visiveis(raiz);
    // linhas curvas
    for (const no of nos) {
      if (!no.aberto) continue;
      for (const f of no.filhos) {
        const lado = f.lado;
        const x1 = no.x + lado * (no.w / 2), y1 = no.y;
        const x2 = f.x - lado * (f.w / 2), y2 = f.y;
        const mx = (x1 + x2) / 2;
        el("path", {
          d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`,
          stroke: f.cor, "stroke-width": f.nivel === 1 ? 6 : f.nivel === 2 ? 3.5 : 2.2,
          fill: "none", "stroke-linecap": "round", class: "mm-linha", opacity: f.nivel === 1 ? 1 : 0.75,
        }, gLinhas);
      }
    }
    // nós
    for (const no of nos) {
      const e = estiloDe(no.nivel);
      const g = el("g", { class: `mm-no nivel-${Math.min(no.nivel, 3)}${no.filhos.length ? " tem-filhos" : ""}`, transform: `translate(${no.x - no.w / 2} ${no.y - no.h / 2})`, tabindex: 0, role: "button", "aria-label": no.t }, gNos);
      g.dataset.id = no.id;
      const cor = no.cor || "#3815E8";
      if (no.nivel === 0) {
        el("rect", { width: no.w, height: no.h, rx: 26, fill: "url(#mm-grad)", class: "mm-caixa sombra" }, g);
      } else if (no.nivel === 1) {
        el("rect", { width: no.w, height: no.h, rx: no.h / 2 > 22 ? 18 : no.h / 2, fill: cor, class: "mm-caixa sombra" }, g);
      } else {
        el("rect", { width: no.w, height: no.h, rx: 12, fill: "#fff", stroke: cor, "stroke-width": no.nivel === 2 ? 2.2 : 1.4, class: "mm-caixa" }, g);
      }
      const corTexto = no.nivel <= 1 ? "#fff" : "#141414";
      let tx = e.px;
      let ty = e.py;
      const temArte = no.nivel <= 1 && no.img;
      if (temArte) {
        const tam = no.nivel === 0 ? 56 : 30;
        const fo = el("foreignObject", { x: no.nivel === 0 ? (no.w - tam) / 2 : e.px, y: no.nivel === 0 ? e.py : (no.h - tam) / 2, width: tam, height: tam }, g);
        const div = document.createElement("div");
        div.className = "mm-arte";
        div.style.color = "#fff";
        div.style.setProperty("--acento", no.nivel === 0 ? "#3EFFB6" : "rgba(255,255,255,.75)");
        div.dataset.svg = no.img;
        fo.append(div);
        if (no.nivel === 0) ty += tam + 8; else tx += tam + 8;
      }
      const texto = el("text", { fill: corTexto, style: `font:${e.fonte}` }, g);
      const blocoAltura = no.linhas.length * e.linha;
      const inicioY = no.nivel === 0 ? ty : (no.h - blocoAltura) / 2;
      no.linhas.forEach((l, i) => {
        const t = el("tspan", { x: no.nivel === 0 ? no.w / 2 : tx, y: inicioY + e.linha * (i + 0.78), "text-anchor": no.nivel === 0 ? "middle" : "start" }, texto);
        t.textContent = l;
      });
      if (no.filhos.length && no.nivel > 0) {
        const bx = no.w - 16, by = no.h / 2;
        el("circle", { cx: bx, cy: by, r: 8.5, fill: no.nivel === 1 ? "rgba(255,255,255,.25)" : cor }, g);
        const s = el("text", { x: bx, y: by + 4.2, "text-anchor": "middle", fill: "#fff", style: "font:800 13px Arial,sans-serif" }, g);
        s.textContent = no.aberto ? "−" : "+";
      } else if (no.n) {
        el("circle", { cx: no.w - 13, cy: no.h / 2, r: 4, fill: cor, opacity: 0.6 }, g);
      }
    }
    ilustrar(gNos);
  }

  const porId = (id, no = raiz) => (no.id === id ? no : no.filhos.map((f) => porId(id, f)).find(Boolean));

  function mostrarNota(no) {
    if (!no.n) { nota.hidden = true; return; }
    nota.querySelector("strong").textContent = no.t;
    nota.querySelector("span").textContent = no.n;
    nota.style.setProperty("--cor", no.cor || "#3815E8");
    nota.hidden = false;
  }
  nota.querySelector("button").addEventListener("click", () => (nota.hidden = true));

  function tocar(id) {
    const no = porId(id);
    if (!no) return;
    document.getElementById("mm-dica").hidden = true;
    mostrarNota(no);
    if (!no.filhos.length || no.nivel === 0) return;
    // centraliza a mudança: guarda a posição do nó na tela
    const antesX = no.x * vis.k + vis.x, antesY = no.y * vis.k + vis.y;
    no.aberto = !no.aberto;
    if (!no.aberto) no.filhos.forEach(function fechar(f) { f.aberto = false; f.filhos.forEach(fechar); });
    desenhar();
    vis.x = antesX - no.x * vis.k; vis.y = antesY - no.y * vis.k;
    aplicar(false);
    if (no.aberto) requestAnimationFrame(() => mostrarRamo(no));
  }

  // Interação: toque, arrastar, pinça e roda do mouse
  const ponteiros = new Map();
  let arrasto = null, pinca = null, moveu = false;
  palco.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".mm-controles, .mm-nota")) return;
    palco.setPointerCapture(e.pointerId);
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moveu = false;
    if (ponteiros.size === 1) arrasto = { x: e.clientX, y: e.clientY, vx: vis.x, vy: vis.y, alvo: e.target.closest(".mm-no") };
    if (ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), k: vis.k, vx: vis.x, vy: vis.y, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
      arrasto = null;
    }
  });
  palco.addEventListener("pointermove", (e) => {
    if (!ponteiros.has(e.pointerId)) return;
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const r = palco.getBoundingClientRect();
    if (pinca && ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      const k = Math.min(3, Math.max(0.2, pinca.k * Math.hypot(a.x - b.x, a.y - b.y) / pinca.d));
      const cx = pinca.cx - r.left, cy = pinca.cy - r.top;
      vis.k = k;
      vis.x = cx - (cx - pinca.vx) * (k / pinca.k) + ((a.x + b.x) / 2 - pinca.cx);
      vis.y = cy - (cy - pinca.vy) * (k / pinca.k) + ((a.y + b.y) / 2 - pinca.cy);
      moveu = true;
      aplicar(false);
    } else if (arrasto) {
      const dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) moveu = true;
      if (moveu) { vis.x = arrasto.vx + dx; vis.y = arrasto.vy + dy; aplicar(false); }
    }
  });
  const soltar = (e) => {
    if (!ponteiros.has(e.pointerId)) return;
    ponteiros.delete(e.pointerId);
    if (ponteiros.size < 2) pinca = null;
    if (arrasto && !moveu && arrasto.alvo) tocar(Number(arrasto.alvo.dataset.id));
    if (ponteiros.size === 0) arrasto = null;
  };
  palco.addEventListener("pointerup", soltar);
  palco.addEventListener("pointercancel", soltar);
  palco.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = palco.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const k = Math.min(3, Math.max(0.2, vis.k * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
    vis.x = cx - (cx - vis.x) * (k / vis.k); vis.y = cy - (cy - vis.y) * (k / vis.k); vis.k = k;
    aplicar(false);
  }, { passive: false });
  gNos.addEventListener("keydown", (e) => {
    const g = e.target.closest(".mm-no");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tocar(Number(g.dataset.id)); }
  });

  const zoom = (f) => {
    const cx = palco.clientWidth / 2, cy = palco.clientHeight / 2;
    const k = Math.min(3, Math.max(0.2, vis.k * f));
    vis.x = cx - (cx - vis.x) * (k / vis.k); vis.y = cy - (cy - vis.y) * (k / vis.k); vis.k = k;
    aplicar(true);
  };
  document.getElementById("mm-mais").addEventListener("click", () => zoom(1.3));
  document.getElementById("mm-menos").addEventListener("click", () => zoom(1 / 1.3));
  document.getElementById("mm-centro").addEventListener("click", () => ajustar(true));
  const botaoAbrir = document.getElementById("mm-abrir");
  botaoAbrir.addEventListener("click", () => {
    const abrir = botaoAbrir.textContent === "Abrir tudo";
    (function marcar(no) { if (no.nivel > 0) no.aberto = abrir; no.filhos.forEach(marcar); })(raiz);
    botaoAbrir.textContent = abrir ? "Fechar tudo" : "Abrir tudo";
    nota.hidden = true;
    desenhar();
    ajustar(true);
  });

  // gradiente do centro
  const defs = el("defs", {}, document.getElementById("mm-svg"));
  const grad = el("linearGradient", { id: "mm-grad", x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
  el("stop", { offset: "0", "stop-color": "#3815E8" }, grad);
  el("stop", { offset: "1", "stop-color": "#2509B0" }, grad);

  // espera as fontes para medir o texto certo
  (document.fonts?.ready ?? Promise.resolve()).then(() => { desenhar(); ajustar(false); });
}

const idMapa = new URLSearchParams(location.search).get("m");
idMapa ? telaMapa(idMapa) : telaListaMapas();
