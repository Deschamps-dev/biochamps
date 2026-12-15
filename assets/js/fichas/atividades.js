// Atividades de revisão das fichas: ordenar etapas e perguntas de múltipla escolha.
// Lê a configuração de <script type="application/json" id="atividades">.
(function () {
  const cfg = JSON.parse(document.getElementById("atividades").textContent);
  const alvo = document.getElementById("atividades-area");
  const embaralhar = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

  // 1. Ordenar
  const ord = cfg.ordenar;
  const bloco = document.createElement("section");
  bloco.className = "atv";
  bloco.innerHTML = `
    <h3>${ord.titulo}</h3>
    <p class="atv-sub">${ord.instrucao}</p>
    <ol class="atv-resposta" id="atv-resposta"></ol>
    <div class="atv-opcoes" id="atv-opcoes"></div>
    <p class="atv-feedback" id="atv-feedback" hidden></p>
    <button class="botao secundario atv-reiniciar" id="atv-reiniciar" hidden>Tentar de novo</button>`;
  alvo.append(bloco);
  const elResp = bloco.querySelector("#atv-resposta");
  const elOpc = bloco.querySelector("#atv-opcoes");
  const elFb = bloco.querySelector("#atv-feedback");
  const btR = bloco.querySelector("#atv-reiniciar");
  function iniciarOrdem() {
    elResp.innerHTML = ord.etapas.map(() => `<li class="vaga"></li>`).join("");
    elOpc.innerHTML = embaralhar(ord.etapas.map((t, i) => ({ t, i }))).map((e) => `<button class="atv-chip" data-i="${e.i}">${e.t}</button>`).join("");
    elFb.hidden = true; btR.hidden = true;
  }
  let erros = 0;
  elOpc.addEventListener("click", (e) => {
    const b = e.target.closest(".atv-chip");
    if (!b) return;
    const pos = elResp.querySelectorAll("li.ok").length;
    if (Number(b.dataset.i) === pos) {
      const li = elResp.children[pos];
      li.className = "ok"; li.textContent = b.textContent;
      b.remove();
      if (pos + 1 === ord.etapas.length) {
        elFb.hidden = false; elFb.className = "atv-feedback certo";
        elFb.textContent = erros ? `Completou! Você errou ${erros} ${erros === 1 ? "vez" : "vezes"} no caminho. Tente de novo para acertar de primeira.` : "Perfeito, ordem certa de primeira! 🎉";
        btR.hidden = false; erros = 0;
      }
    } else {
      erros++;
      b.classList.remove("errou"); void b.offsetWidth; b.classList.add("errou");
      if (navigator.vibrate) navigator.vibrate(60);
    }
  });
  btR.addEventListener("click", iniciarOrdem);
  iniciarOrdem();

  // 2. Múltipla escolha
  cfg.perguntas.forEach((q, n) => {
    const s = document.createElement("section");
    s.className = "atv";
    const certa = q.opcoes[q.certa];
    s.innerHTML = `
      <span class="atv-num">Pergunta ${n + 1} de ${cfg.perguntas.length}</span>
      <h3>${q.p}</h3>
      <div class="atv-alternativas">${embaralhar(q.opcoes).map((o) => `<button class="atv-alt" data-certa="${o === certa}">${o}</button>`).join("")}</div>
      <p class="atv-feedback" hidden></p>`;
    s.querySelector(".atv-alternativas").addEventListener("click", (e) => {
      const b = e.target.closest(".atv-alt");
      if (!b || s.dataset.respondida) return;
      s.dataset.respondida = "1";
      const acertou = b.dataset.certa === "true";
      b.classList.add(acertou ? "certo" : "errado");
      s.querySelector('[data-certa="true"]').classList.add("certo");
      const fb = s.querySelector(".atv-feedback");
      fb.hidden = false; fb.className = `atv-feedback ${acertou ? "certo" : "errado"}`;
      fb.textContent = (acertou ? "Isso! " : "Quase. ") + q.explica;
    });
    alvo.append(s);
  });
})();
