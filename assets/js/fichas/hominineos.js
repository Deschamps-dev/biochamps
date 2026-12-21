// Ficha interativa: cinco crânios de hominíneos (modelos simplificados, fora de escala exata)
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  afarensis: { nome: "Australopithecus afarensis", curto: "A. afarensis", texto: "3,85 a 2,95 milhões de anos. Espécie de Lucy. Andava sobre dois pés e tinha cérebro de cerca de um terço do nosso." },
  habilis: { nome: "Homo habilis", curto: "H. habilis", texto: "2,4 a 1,4 milhões de anos. Cérebro um pouco maior. Associado a ferramentas de pedra." },
  erectus: { nome: "Homo erectus", curto: "H. erectus", texto: "1,89 milhão a 110 mil anos. Corpo de proporções parecidas com as nossas. Viveu na África e na Ásia." },
  neander: { nome: "Homo neanderthalensis", curto: "Neandertal", texto: "400 mil a 40 mil anos. Crânio longo e baixo, com cérebro tão grande quanto o nosso. Cruzou com a nossa espécie." },
  sapiens: { nome: "Homo sapiens", curto: "H. sapiens", texto: "Desde cerca de 300 mil anos. Caixa craniana alta e arredondada, face pequena e queixo." },
};
const PASSOS = [
  { titulo: "Cinco crânios, uma família", texto: "Modelos simplificados, do mais antigo ao mais recente. Toque em cada crânio para conhecer a espécie.", cam: [0, 1.6, 15], olhar: [0, 0.2, 0] },
  { titulo: "1. Lucy: bípede, cérebro pequeno", texto: "Australopithecus afarensis já andava sobre dois pés. A face é projetada para a frente, e a caixa craniana é pequena.", cam: [-5.6, 0.8, 6.4], olhar: [-5.2, 0.25, 0] },
  { titulo: "2. O cérebro aumenta", texto: "A parte roxa mostra o espaço do cérebro. Ele cresce principalmente no gênero Homo, nos últimos 2 milhões de anos.", cam: [0, 1.4, 14.5], olhar: [0, 0.2, 0] },
  { titulo: "3. Neandertal e sapiens", texto: "Os dois têm cérebro grande. O neandertal tem crânio longo e baixo e osso saliente sobre os olhos. Nós temos testa alta e queixo.", cam: [4, 0.9, 8.4], olhar: [3.95, 0.25, 0] },
  { titulo: "4. Quando cada um viveu", texto: "Cada barra é o tempo de existência da espécie. Onde as barras se sobrepõem, elas viveram na mesma época.", cam: [0, 0.2, 15.5], olhar: [0, -0.5, 0] },
  { titulo: "5. Uma árvore, não uma fila", texto: "Esses cinco não formam uma linha de pais e filhos. São ramos de uma árvore, com muitos outros não mostrados. Só o nosso restou.", cam: [0, 0.4, 15.5], olhar: [0, -0.4, 0] },
];
// c: comprimento, a: altura e l: largura da caixa craniana; p: projeção da face; s: saliência sobre os olhos; q: queixo; cr: volume relativo
const ESP = [
  { k: "afarensis", x: -5.2, c: 0.68, a: 0.5, l: 0.5, f: 0.62, p: 0.52, s: 0.75, q: 0, m: 0.95, cor: 0xd9b98c, ini: 3.85, fim: 2.95 },
  { k: "habilis", x: -2.6, c: 0.77, a: 0.6, l: 0.57, f: 0.58, p: 0.36, s: 0.6, q: 0, m: 0.82, cor: 0xdcc096, ini: 2.4, fim: 1.4 },
  { k: "erectus", x: 0, c: 0.98, a: 0.68, l: 0.68, f: 0.62, p: 0.28, s: 1, q: 0, m: 0.85, cor: 0xe0c9a2, ini: 1.89, fim: 0.11 },
  { k: "neander", x: 2.65, c: 1.18, a: 0.82, l: 0.82, f: 0.7, p: 0.24, s: 0.95, q: 0, m: 0.8, cor: 0xe6d3b0, ini: 0.4, fim: 0.04 },
  { k: "sapiens", x: 5.3, c: 1.02, a: 0.98, l: 0.78, f: 0.54, p: 0.02, s: 0.12, q: 1, m: 0.62, cor: 0xf0e4c8, ini: 0.3, fim: 0 },
];

iniciarFicha({
  partes: PARTES,
  chips: ["afarensis", "habilis", "erectus", "neander", "sapiens"],
  passos: PASSOS,
  rotuloComecar: "Conhecer Lucy ›",
  distMin: 2.5, distMax: 36,
  construir({ THREE, cena, mat, marcar }) {
    const escuro = mat(0x2a1f18), dente = mat(0xfbf7ea);
    const esfera = (m, sx, sy, sz, x, y, z, pai) => { const e = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), m); e.scale.set(sx, sy, sz); e.position.set(x, y, z); pai.add(e); return e; };

    // crânio de perfil: a face aponta para +x
    function cranio(E) {
      const g = new THREE.Group(), osso = mat(E.cor), caixa = mat(E.cor, { transparent: true, opacity: 1 });
      const cy = 0.42 + E.a * 0.5, fx = E.c * 0.72;
      const cx = esfera(caixa, E.c, E.a, E.l, 0, cy, 0, g);
      const cer = esfera(mat(0x7b4dff), E.c * 0.86, E.a * 0.84, E.l * 0.84, 0, cy + 0.01, 0, g);
      const yo = cy - E.a * 0.3;                                           // altura das órbitas
      const zl = E.l * 0.62;
      esfera(osso, 0.34, E.f * 0.62, zl, fx, yo - E.f * 0.32, 0, g);         // face
      // maxila: avança conforme a projeção
      const yb = yo - E.f * 0.82, bx = fx + 0.14 + E.p * 0.62;
      const max = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.18 + E.p * 0.7, 10, 20), osso);
      max.rotation.z = Math.PI / 2 - E.p * 0.55; max.scale.z = zl / 0.27; max.position.set((fx + bx) / 2, yb + 0.12 + E.p * 0.1, 0); g.add(max);
      [-1, 1].forEach((s) => {
        esfera(escuro, 0.13, 0.15, 0.13, fx + 0.24, yo, s * zl * 0.5, g);   // órbitas
        g.add(tubo([fx + 0.12, yo - 0.2, s * zl * 0.92], [-E.c * 0.12, yo - 0.2, s * E.l * 0.93], 0.055, osso)); // arco zigomático
        g.add(tubo([bx - 0.12, yb - 0.27, s * zl * 0.45], [-E.c * 0.02, yb - 0.12, s * E.l * 0.72], 0.1 * E.m + 0.03, osso)); // mandíbula
        g.add(tubo([-E.c * 0.02, yb - 0.12, s * E.l * 0.72], [-E.c * 0.06, yo - 0.15, s * E.l * 0.8], 0.09 * E.m + 0.02, osso));
      });
      if (E.s > 0.2) { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.075 * E.s + 0.02, zl * 1.25, 8, 16), osso); t.rotation.x = Math.PI / 2; t.position.set(fx + 0.2, yo + 0.2, 0); g.add(t); }
      esfera(escuro, 0.07, 0.12, 0.09, fx + 0.33 + E.p * 0.16, yo - E.f * 0.36, 0, g); // abertura do nariz
      if (E.k === "neander") esfera(osso, 0.22, 0.2, 0.3, -E.c * 0.93, cy - 0.12, 0, g);
      // arcadas
      const frente = new THREE.Mesh(new THREE.CapsuleGeometry(0.12 * E.m + 0.02, zl * 0.75, 8, 16), osso); frente.rotation.x = Math.PI / 2; frente.position.set(bx - 0.1, yb - 0.27, 0); g.add(frente);
      for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 2, z = a * zl * 0.72, x = bx + 0.1 - a * a * 0.34; [0.0, -0.105].forEach((dy) => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.085), dente); d.position.set(x, yb - 0.04 + dy, z); g.add(d); }); }
      if (E.q) esfera(osso, 0.1, 0.1, 0.17, bx + 0.05, yb - 0.38, 0, g);     // queixo
      marcar(g, E.k); cena.add(g);
      return { g, E, caixa, cer, cx };
    }
    const cs = ESP.map(cranio);
    const R = (t, cor, x, y, z = 0, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const nomes = ESP.map((E, i) => R(["A. afarensis", "H. habilis", "H. erectus", "neandertal", "H. sapiens"][i], "#3815E8", E.x, -1.25, 0.4, 0.42));
    const vol = ESP.map((E, i) => R(["pequeno", "um pouco maior", "maior", "grande", "grande"][i], "#7B4DFF", E.x, 2.15, 0, 0.38));

    // linha do tempo: 4 milhões de anos até hoje
    const linha = new THREE.Group(); cena.add(linha);
    const X = (ma) => 6.2 - (ma / 4) * 12.4;
    linha.add(tubo([X(4), -4.0, 0], [X(0), -4.0, 0], 0.03, mat(0x55506a)));
    [4, 3, 2, 1, 0].forEach((m) => { linha.add(tubo([X(m), -4.12, 0], [X(m), -3.88, 0], 0.025, mat(0x55506a))); const r = rotulo(m ? `${m} mi` : "hoje", { cor: "#55506A", altura: 0.36 }); r.position.set(X(m), -4.42, 0); linha.add(r); });
    const CORB = [0xe07a00, 0xf0b429, 0x1c8d70, 0x3f7fe8, 0x3815e8];
    const barras = ESP.map((E, i) => {
      const w = Math.max(0.14, X(E.fim) - X(E.ini)), b = new THREE.Mesh(new THREE.BoxGeometry(1, 0.24, 0.24), mat(CORB[i]));
      b.position.y = -2.0 - i * 0.4; linha.add(marcar(b, E.k)); return { b, w, x0: X(E.ini) };
    });

    // árvore: ramos partem de um tronco comum e chegam a cada crânio
    const arv = new THREE.Group(); cena.add(arv);
    const mR = mat(0x1c8d70), mV = mat(0x3effb6);
    const ramo = (pts, m, r) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, -0.2))); const t = new THREE.Mesh(new THREE.TubeGeometry(c, 40, r, 10), m); arv.add(t); return t; };
    const ramos = [
      ramo([[-1.6, -4.4], [-1.5, -3.8], [-3.4, -2.9], [-5.2, -1.65]], mR, 0.07),
      ramo([[-1.5, -3.8], [-1.3, -3.3], [-2.2, -2.5], [-2.6, -1.65]], mR, 0.07),
      ramo([[-1.3, -3.3], [-0.2, -2.9], [0, -2.3], [0, -1.65]], mR, 0.07),
      ramo([[-0.2, -2.9], [1.8, -2.75], [2.4, -2.3], [2.65, -1.65]], mR, 0.07),
      ramo([[1.8, -2.75], [3.8, -2.7], [5, -2.3], [5.3, -1.65]], mV, 0.09),
      ramo([[-2.6, -3.42], [-3.9, -3.5], [-4.9, -3.1]], mat(0xb8b3cc), 0.05),
      ramo([[0.8, -2.86], [1.1, -2.4], [1.3, -2.0]], mat(0xb8b3cc), 0.05),
    ];
    const rO = R("outros ramos extintos", "#77718F", -5.0, -3.95, 0, 0.36), rH = R("único ramo vivo", "#1C8D70", 5.0, -3.25, 0, 0.4);
    const rL = R("face projetada", "#E07A00", -4.35, -0.72, 0.9, 0.2), rQ = R("queixo", "#1C8D70", 6.75, -0.4, 0.4, 0.27), rS = R("osso saliente", "#E07A00", 3.3, 1.72, 0.5, 0.25);

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        const mostra = passo === 2 ? suave(limitar((T - 0.6) / 1.4)) : 0;
        cs.forEach(({ g, E, caixa, cer }, i) => {
          g.position.set(E.x - E.p * 0.25, Math.sin(T * 0.9 + i) * 0.04, 0);
          const base = -0.45;                                              // três quartos: mostra perfil e face
          g.rotation.y = base + Math.sin(T * 0.5 + i * 0.5) * (passo === 0 ? 0.35 : 0.18);
          caixa.opacity = 1 - mostra * 0.72; caixa.depthWrite = mostra < 0.05;
          cer.visible = mostra > 0.02;
          vol[i].visible = passo === 2 && T > 1.6 + i * 0.3;
          nomes[i].visible = passo !== 1 || i === 0;
        });
        linha.visible = passo === 4;
        barras.forEach(({ b, w, x0 }, i) => { const f = Math.max(0.01, suave(limitar((T - 0.4 - i * 0.55) / 0.9))); b.scale.x = w * f; b.position.x = x0 + (w * f) / 2; });
        arv.visible = passo === 5;
        ramos.forEach((r, i) => { const n = r.geometry.index.count; r.geometry.setDrawRange(0, Math.floor((n * suave(limitar((T - 0.3 - Math.min(i, 5) * 0.35) / 1))) / 3) * 3); });
        rO.visible = passo === 5 && T > 2.4; rH.visible = passo === 5 && T > 2.4;
        rL.visible = passo === 1; rQ.visible = rS.visible = passo === 3;
      },
    };
  },
});
