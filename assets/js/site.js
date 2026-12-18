// Deschamps Biologia: cabeçalho, rodapé e páginas montadas a partir de data/materiais.json

// Quando o iChamps for liberado, coloque o endereço aqui e o botão da página inicial passa a funcionar.
const ICHAMPS_URL = "";

// Slides ficam fora do site (aba, listas e leitor). Os PPTX/PDF continuam no Drive do professor.
// Para mostrar de novo, troque para true.
const MOSTRAR_SLIDES = false;

const ICONES = {
  inicio: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  materiais: '<path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
  flashcards: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-2"/>',
  fichas: '<path d="M12 2.8 20.5 7.6v8.8L12 21.2 3.5 16.4V7.6z"/><path d="M3.5 7.6 12 12.4l8.5-4.8M12 12.4v8.8"/>',
  apostilas: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7.5h8M8 11h6"/>',
  slides: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 17v4M8 21h8M7 13l3-3 2.5 2.5L17 8"/>',
  mapas: '<circle cx="12" cy="12" r="2.5"/><circle cx="4.5" cy="5.5" r="2"/><circle cx="19.5" cy="5.5" r="2"/><circle cx="4.5" cy="18.5" r="2"/><circle cx="19.5" cy="18.5" r="2"/><path d="m6 7 4 3.5M18 7l-4 3.5M6 17l4-3.5M18 17l-4-3.5"/>',
};

// As apostilas são o destaque do site; slides ficam separados, junto das outras categorias
const PAGINAS = [
  { href: "index.html", nome: "Início", longo: "Início", icone: "inicio" },
  { href: "apostilas.html", nome: "Apostilas", longo: "Apostilas", icone: "apostilas", destaque: true },
  { href: "flashcards.html", nome: "Flashcards", longo: "Flashcards", icone: "flashcards" },
  { href: "mapas.html", nome: "Mapas", longo: "Mapas mentais", icone: "mapas" },
  { href: "fichas.html", nome: "Fichas", longo: "Fichas interativas", icone: "fichas" },
  { href: "slides.html", nome: "Slides", longo: "Slides", icone: "slides" },
].filter((p) => MOSTRAR_SLIDES || p.href !== "slides.html");

const ehApostila = (m) => String(m.tipo).toLowerCase() === "apostila";
const paginaDoTipo = (m) => (ehApostila(m) ? "apostilas.html" : "slides.html");

// Baralhos e mapas apontam para o id dos slides; com os slides ocultos, levam à apostila do mesmo assunto
function linkMaterial(id) {
  if (!id) return null;
  if (MOSTRAR_SLIDES) return { id, rotulo: "Ver os slides" };
  return { id: id.replace(/-slides$/, "-apostila"), rotulo: "Ler a apostila" };
}

function esc(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function montarCabecalho() {
  const atual = location.pathname.split("/").pop() || "index.html";
  const pai = document.body.dataset.secao; // página filha marca qual menu fica ativo
  const links = PAGINAS.map((p) => {
    const ativo = p.href === atual || p.href === pai;
    return `<a href="${p.href}"${ativo ? ' aria-current="page"' : ""}${p.destaque ? ' class="menu-destaque"' : ""}>${p.longo}</a>`;
  }).join("");
  const topo = document.createElement("header");
  topo.className = "topo";
  topo.innerHTML = `
    <div class="container">
      <a class="marca" href="index.html" aria-label="Deschamps Biologia, página inicial">
        <img src="assets/img/simbolo-deschamps.png" alt="" width="38" height="38">
        <span class="marca-nome">Deschamps<span class="marca-sub">Biologia</span></span>
      </a>
      <button class="menu-botao" aria-expanded="false" aria-controls="menu">☰ Menu</button>
      <nav class="menu" id="menu" aria-label="Principal">${links}</nav>
    </div>`;
  document.body.prepend(topo);
  const botao = topo.querySelector(".menu-botao");
  const menu = topo.querySelector(".menu");
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
  });

  const abas = document.createElement("nav");
  abas.className = "abas";
  abas.setAttribute("aria-label", "Navegação");
  abas.innerHTML = PAGINAS.map((p) => {
    const ativo = p.href === atual || p.href === pai;
    return `<a href="${p.href}"${ativo ? ' aria-current="page"' : ""}${p.destaque ? ' class="aba-destaque"' : ""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[p.icone]}</svg>${p.nome}</a>`;
  }).join("");
  document.body.append(abas);

  const rodape = document.createElement("footer");
  rodape.className = "rodape";
  rodape.innerHTML = `
    <div class="container">
      <span><strong>Deschamps Biologia</strong> · materiais gratuitos para o ensino médio</span>
      <a href="https://www.instagram.com/deschamps.bio/" target="_blank" rel="noopener">@deschamps.bio no Instagram</a>
    </div>`;
  document.body.append(rodape);
}

let _dados;
async function carregarDados() {
  if (!_dados) {
    const resp = await fetch("data/materiais.json", { cache: "no-cache" });
    _dados = await resp.json();
    if (!MOSTRAR_SLIDES) _dados.materiais = _dados.materiais.filter(ehApostila);
  }
  return _dados;
}

function nomeSerie(dados, id) { return dados.series.find((s) => s.id === id)?.nome ?? ""; }
function nomeTema(dados, serieId, temaId) {
  return dados.series.find((s) => s.id === serieId)?.temas.find((t) => t.id === temaId)?.nome ?? "";
}

function cartaoMaterial(dados, m) {
  return `
    <a class="cartao material ${ehApostila(m) ? "material-apostila" : "material-slides"}" href="material.html?id=${encodeURIComponent(m.id)}">
      <img class="capa" src="${esc(m.capa)}" alt="" loading="lazy">
      <div class="corpo">
        <span class="rotulo">${esc(nomeSerie(dados, m.serie))} · ${esc(nomeTema(dados, m.serie, m.tema))}</span>
        <h3>${esc(m.titulo)}</h3>
        <p>${esc(m.descricao)}</p>
      </div>
    </a>`;
}

function recentes(dados) {
  return [...dados.materiais].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
}

// Página inicial
async function paginaInicio() {
  const dados = await carregarDados();
  document.getElementById("series").innerHTML = dados.series.map((s) => {
    const qtd = dados.materiais.filter((m) => m.serie === s.id).length;
    return `
      <a class="cartao" href="serie.html?s=${s.id}">
        <span class="serie-numero">${esc(s.nome)}</span>
        <p>${esc(s.descricao)}</p>
        <div class="temas-lista">${s.temas.map((t) => `<span class="tema-chip">${esc(t.nome)}</span>`).join("")}</div>
        <span class="rotulo" style="margin-top:.4rem">${qtd} ${qtd === 1 ? "material" : "materiais"}</span>
      </a>`;
  }).join("");
  desenharIconesAtalhos();
  const apostilas = recentes(dados).filter(ehApostila);
  document.getElementById("apostilas-recentes").innerHTML = apostilas.length
    ? apostilas.slice(0, 4).map((m) => cartaoMaterial(dados, m)).join("")
    : `<p class="vazio">As primeiras apostilas chegam em breve.</p>`;
}

// Página de uma série
async function paginaSerie() {
  const dados = await carregarDados();
  const id = new URLSearchParams(location.search).get("s");
  const serie = dados.series.find((s) => s.id === id) ?? dados.series[0];
  document.title = `${serie.nome} · Biochamps | Deschamps Biologia`;
  document.getElementById("serie-nome").textContent = serie.nome;
  document.getElementById("serie-descricao").textContent = serie.descricao;
  const blocoTema = (t) => {
    const lista = dados.materiais.filter((m) => m.serie === serie.id && m.tema === t.id);
    const conteudos = (t.conteudos ?? []).length
      ? `<ul class="conteudos">${t.conteudos.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
      : "";
    const apostilas = lista.filter(ehApostila);
    const slides = lista.filter((m) => !ehApostila(m));
    const materiais = !lista.length
      ? `<p class="vazio">Materiais de ${esc(t.nome)} chegam em breve.</p>`
      : (apostilas.length ? `<h3 class="grupo-titulo grupo-apostilas">Apostilas</h3><div class="grade grade-apostilas">${apostilas.map((m) => cartaoMaterial(dados, m)).join("")}</div>` : "")
      + (slides.length ? `<h3 class="grupo-titulo">Slides</h3><div class="grade grade-slides">${slides.map((m) => cartaoMaterial(dados, m)).join("")}</div>` : "");
    return `<section class="tema-bloco" id="${t.id}"><h2>${esc(t.nome)}</h2>${conteudos}${materiais}</section>`;
  };
  const trimestres = [...new Set(serie.temas.map((t) => t.trimestre ?? 0))].sort();
  document.getElementById("temas").innerHTML =
    `<p class="nota-curriculo">Conteúdos organizados conforme o planejamento anual de Biologia 2027 do professor Thiago Deschamps.</p>` +
    trimestres.map((n) => {
      const temas = serie.temas.filter((t) => (t.trimestre ?? 0) === n);
      const nomeTri = serie.trimestres?.[n] ? `<span class="trimestre-nome">${esc(serie.trimestres[n])}</span>` : "";
      const titulo = n ? `<div class="trimestre-cabeca"><h2 class="trimestre-titulo">${n}º trimestre</h2>${nomeTri}</div>` : "";
      return `<section class="trimestre">${titulo}${temas.map(blocoTema).join("")}</section>`;
    }).join("");
}

// Lista de todos os materiais com filtro e busca
async function paginaMateriais() {
  const dados = await carregarDados();
  const filtros = document.getElementById("filtros");
  const busca = document.getElementById("busca");
  const alvo = document.getElementById("lista");
  const params = new URLSearchParams(location.search);
  let serieAtual = params.get("s") || "todas";
  const tipoAtual = document.body.dataset.tipo; // "apostila" ou "slides"
  alvo.classList.add(tipoAtual === "apostila" ? "grade-apostilas" : "grade-slides");
  filtros.innerHTML = [{ id: "todas", nome: "Todas as séries" }, ...dados.series]
    .map((s) => `<button class="filtro" data-s="${s.id}" aria-pressed="${s.id === serieAtual}">${esc(s.nome)}</button>`).join("");
  filtros.addEventListener("click", (e) => {
    const b = e.target.closest(".filtro");
    if (!b) return;
    serieAtual = b.dataset.s;
    filtros.querySelectorAll(".filtro").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    desenhar();
  });
  busca.addEventListener("input", desenhar);

  const normalizar = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function desenhar() {
    const termo = normalizar(busca.value.trim());
    const lista = recentes(dados).filter((m) => {
      if (serieAtual !== "todas" && m.serie !== serieAtual) return false;
      if (normalizar(m.tipo) !== tipoAtual) return false;
      if (!termo) return true;
      const texto = normalizar([m.titulo, m.descricao, m.tipo, nomeTema(dados, m.serie, m.tema)].join(" "));
      return texto.includes(termo);
    });
    alvo.innerHTML = lista.length
      ? lista.map((m) => cartaoMaterial(dados, m)).join("")
      : `<p class="vazio">${busca.value.trim() ? "Nada encontrado com essa busca." : tipoAtual === "apostila" ? "As primeiras apostilas chegam em breve." : "Os primeiros slides chegam em breve."}</p>`;
  }
  desenhar();
}

// Página de um material
async function paginaMaterial() {
  const dados = await carregarDados();
  const id = new URLSearchParams(location.search).get("id");
  const m = dados.materiais.find((x) => x.id === id);
  const alvo = document.getElementById("material");
  if (!m) {
    alvo.innerHTML = `<div class="container secao"><p class="vazio">Material não encontrado. <a href="apostilas.html">Ver as apostilas</a>.</p></div>`;
    return;
  }
  document.title = `${m.titulo} · Biochamps | Deschamps Biologia`;
  marcarMenu(paginaDoTipo(m));
  const serie = nomeSerie(dados, m.serie);
  const tema = nomeTema(dados, m.serie, m.tema);
  alvo.innerHTML = `
    <section class="cabecalho-pagina">
      <div class="container material-cabecalho">
        <div>
          <span class="trilha"><a href="serie.html?s=${m.serie}">${esc(serie)}</a> › <a href="serie.html?s=${m.serie}#${m.tema}">${esc(tema)}</a></span>
          <h1>${esc(m.titulo)}</h1>
          <p>${esc(m.descricao)}</p>
        </div>
        <div class="botoes">
          <a class="botao secundario" href="${esc(m.arquivo)}" download>Baixar PDF</a>
          <a class="botao secundario" href="${esc(m.arquivo)}" target="_blank" rel="noopener">Abrir em tela cheia</a>
        </div>
      </div>
    </section>
    <section class="secao leitor">
      <div class="container">
        <div class="visualizador">
          <div class="slides" id="slides"><p class="slides-status">Carregando ${ehApostila(m) ? "a apostila" : "os slides"}...</p></div>
        </div>
      </div>
    </section>`;
  mostrarSlides(m.arquivo, document.getElementById("slides"));
  // Se houver baralho de flashcards ligado a este material, mostra o atalho
  fetch("data/flashcards.json", { cache: "no-cache" }).then((r) => r.json()).then((fc) => {
    const bar = fc.baralhos.find((b) => b.material === m.id || linkMaterial(b.material)?.id === m.id);
    if (bar) alvo.querySelector(".botoes").insertAdjacentHTML("afterbegin",
      `<a class="botao" href="flashcards.html?b=${encodeURIComponent(bar.id)}">Estudar com flashcards</a>`);
  }).catch(() => {});
}

// Desenha cada página do PDF como imagem, só quando ela chega perto da tela (economiza dados no celular)
async function mostrarSlides(arquivo, alvo) {
  try {
    await carregarScript("assets/vendor/pdfjs/pdf.min.js");
    const pdfjs = window.pdfjsLib;
    pdfjs.GlobalWorkerOptions.workerSrc = "assets/vendor/pdfjs/pdf.worker.min.js";
    const pdf = await pdfjs.getDocument(arquivo).promise;
    const primeira = await pdf.getPage(1);
    const v = primeira.getViewport({ scale: 1 });
    alvo.innerHTML = "";
    const obs = new IntersectionObserver((itens) => {
      for (const it of itens) {
        if (!it.isIntersecting) continue;
        obs.unobserve(it.target);
        desenharPagina(pdf, Number(it.target.dataset.pagina), it.target);
      }
    }, { rootMargin: "600px 0px" });
    for (let n = 1; n <= pdf.numPages; n++) {
      const caixa = document.createElement("div");
      caixa.className = "slide";
      caixa.style.aspectRatio = `${v.width} / ${v.height}`;
      caixa.dataset.pagina = n;
      caixa.innerHTML = `<span class="slide-num">${n} / ${pdf.numPages}</span>`;
      alvo.append(caixa);
      obs.observe(caixa);
    }
  } catch (erro) {
    console.warn(erro);
    alvo.innerHTML = `<p class="slides-status">Não foi possível mostrar os slides aqui. Use o botão <strong>Abrir em tela cheia</strong>.</p>`;
  }
}

async function desenharPagina(pdf, n, caixa) {
  const pagina = await pdf.getPage(n);
  const base = pagina.getViewport({ scale: 1 });
  const nitidez = Math.min(window.devicePixelRatio || 1, 2);
  const escala = (caixa.clientWidth * nitidez) / base.width;
  const vp = pagina.getViewport({ scale: escala });
  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(vp.width);
  canvas.height = Math.floor(vp.height);
  canvas.setAttribute("aria-label", `Slide ${n}`);
  caixa.prepend(canvas);
  await pagina.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
}

function carregarScript(src) {
  return new Promise((ok, falha) => {
    if (window.pdfjsLib) return ok();
    const s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = falha;
    document.head.append(s);
  });
}

// Marca no menu a seção certa depois que a página sabe o tipo do material
function marcarMenu(href) {
  document.querySelectorAll(".menu a, .abas a").forEach((a) => {
    if (a.getAttribute("href") === href) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function desenharIconesAtalhos() {
  document.querySelectorAll("[data-icone]").forEach((el) => {
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[el.dataset.icone]}</svg>`;
  });
}

function ativarIchamps() {
  const b = document.getElementById("botao-ichamps");
  if (!b) return;
  if (ICHAMPS_URL) {
    b.href = ICHAMPS_URL;
    b.removeAttribute("aria-disabled");
    b.closest(".ichamps")?.querySelector(".selo")?.remove();
  } else {
    b.textContent = "Acessar o iChamps (em breve)";
    b.addEventListener("click", (e) => e.preventDefault());
  }
}

montarCabecalho();
ativarIchamps();
const pagina = document.body.dataset.pagina;
({ inicio: paginaInicio, serie: paginaSerie, materiais: paginaMateriais, material: paginaMaterial }[pagina])?.();
