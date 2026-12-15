// Lista de fichas interativas
(async function () {
  const [fc, mat] = await Promise.all([
    fetch("data/fichas.json", { cache: "no-cache" }).then((r) => r.json()),
    fetch("data/materiais.json", { cache: "no-cache" }).then((r) => r.json()),
  ]);
  const alvo = document.getElementById("conteudo");
  const blocos = mat.series.map((s) => {
    const lista = fc.fichas.filter((f) => f.serie === s.id);
    if (!lista.length) return "";
    return `<section class="tema-bloco"><h2>${esc(s.nome)}</h2><div class="decks">${lista.map((f) => {
      const tema = s.temas.find((t) => t.id === f.tema)?.nome ?? "";
      return `
        <a class="deck deck-ficha" href="${esc(f.pagina)}">
          <div class="deck-capa">
            <div class="ficha-cubo" aria-hidden="true"><span data-svg="${esc(f.capa)}"></span></div>
            <div class="deck-info">
              <span class="deck-chip">${esc(s.nome)} · ${esc(tema)}</span>
              <h3>${esc(f.titulo)}</h3>
              <p>${esc(f.descricao)}</p>
            </div>
          </div>
          <div class="deck-corpo">
            <div class="ficha-recursos">${f.recursos.map((r) => `<span>${esc(r)}</span>`).join("")}</div>
            <span class="deck-botao">Abrir a ficha</span>
          </div>
        </a>`;
    }).join("")}</div></section>`;
  }).join("");
  alvo.innerHTML = blocos || `<p class="vazio">As primeiras fichas chegam em breve.</p>`;
  for (const el of alvo.querySelectorAll("[data-svg]")) {
    el.innerHTML = await fetch(`assets/img/flashcards/${el.dataset.svg}`).then((r) => (r.ok ? r.text() : ""));
  }
})();
