// Ficha interativa: glicose, formação da maltose por desidratação e as cadeias de amido, glicogênio e celulose
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  glicose: { nome: "Glicose (C₆H₁₂O₆)", curto: "Glicose", texto: "Monossacarídeo com seis carbonos. Na célula forma um anel com cinco carbonos e um oxigênio. É o principal combustível das células." },
  oxigenioAnel: { nome: "Oxigênio do anel", texto: "O anel da glicose tem cinco carbonos e um átomo de oxigênio." },
  ligacao: { nome: "Ligação glicosídica", curto: "Ligação glicosídica", texto: "Une dois monossacarídeos. Forma-se por desidratação (sai uma molécula de água) e se desfaz por hidrólise." },
  agua: { nome: "Molécula de água", texto: "Liberada na síntese por desidratação. Na hidrólise, a água entra e quebra a ligação." },
  amido: { nome: "Amido", texto: "Reserva de energia dos vegetais: muitas glicoses em cadeia que se enrola em hélice." },
  glicogenio: { nome: "Glicogênio", texto: "Reserva dos animais e dos fungos, no fígado e nos músculos. Muito ramificado: libera glicose rápido por várias pontas." },
  celulose: { nome: "Celulose", texto: "Cadeias retas de glicose, unidas lado a lado por ligações de hidrogênio, formam fibras resistentes da parede celular vegetal." },
};

const PASSOS = [
  { titulo: "Dos açúcares ao amido", texto: "Duas moléculas de glicose. Gire, aproxime e toque nas partes.", cam: [0, 1.5, 8], olhar: [0, 0, 0] },
  { titulo: "1. Desidratação", texto: "As duas glicoses se aproximam. Um OH de uma e um H da outra saem juntos e formam uma molécula de água.", cam: [0, 1, 6], olhar: [0, 0, 0] },
  { titulo: "2. Nasce a maltose", texto: "As glicoses ficam unidas pela ligação glicosídica. Glicose + glicose = maltose, um dissacarídeo. Com glicose + frutose seria sacarose; com glicose + galactose, lactose.", cam: [0, 1, 6], olhar: [0, 0, 0] },
  { titulo: "3. Amido", texto: "Unindo milhares de glicoses, formam-se os polissacarídeos. O amido, reserva das plantas, forma uma cadeia que se enrola em hélice.", cam: [0, 2, 14], olhar: [0, -5, 0] },
  { titulo: "4. Glicogênio", texto: "O glicogênio, reserva dos animais (fígado e músculos) e dos fungos, é muito ramificado. Cada ponta pode liberar glicose ao mesmo tempo.", cam: [0, 2, 14], olhar: [0, -5, 0] },
  { titulo: "5. Celulose", texto: "Na celulose, as cadeias são retas e se unem lado a lado por ligações de hidrogênio, formando fibras firmes. Sem a enzima celulase, não conseguimos digeri-la.", cam: [0, 2, 14], olhar: [0, -5, 0] },
  { titulo: "6. Hidrólise", texto: "Na digestão, enzimas usam água para quebrar as ligações glicosídicas: a maltose volta a ser duas glicoses, que são absorvidas pelo intestino.", cam: [0, 1, 6], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["glicose", "oxigenioAnel", "ligacao"],
  passos: PASSOS,
  rotuloComecar: "Unir as glicoses ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const matAnel = mat(CORES.roxo), matO = mat(0xff3b6b), matLig = mat(CORES.menta, { emissive: 0x1f6b55 });
    const matH = mat(0xf4f4ff), matOW = mat(0x4aa3ff);

    function anel(parte = "glicose", m = matAnel, r = 0.55) {
      const g = new THREE.Group();
      const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.12, 10, 6), m);
      t.rotation.z = Math.PI / 6;
      g.add(marcar(t, parte));
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), matO);
      o.position.set(0, r, 0);
      g.add(marcar(o, parte === "glicose" ? "oxigenioAnel" : parte));
      return g;
    }
    function moleculaAgua() {
      const g = new THREE.Group();
      g.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), matOW), "agua"));
      for (const s of [-1, 1]) {
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), matH);
        h.position.set(0.2 * s, -0.16, 0);
        g.add(marcar(h, "agua"));
      }
      return g;
    }

    // ---- dupla de glicoses ----
    const g1 = anel(), g2 = anel();
    cena.add(g1, g2);
    const lig = marcar(tubo([-0.55, 0, 0], [0.55, 0, 0], 0.09, matLig), "ligacao");
    cena.add(lig);
    const ag = moleculaAgua();
    cena.add(ag);
    const rotAgua = rotulo("H₂O", { cor: "#4AA3FF", altura: 0.34 }); cena.add(rotAgua);
    const rotMalt = rotulo("maltose", { cor: "#3815E8", altura: 0.4 }); rotMalt.position.set(0, 1.4, 0); cena.add(rotMalt);
    const rotG1 = rotulo("glicose", { cor: "#3815E8", altura: 0.32 }), rotG2 = rotulo("glicose", { cor: "#3815E8", altura: 0.32 });
    cena.add(rotG1, rotG2);

    // ---- polissacarídeos (centro em y = −5) ----
    const Y = -5;
    const amido = new THREE.Group(), glicogenio = new THREE.Group(), celulose = new THREE.Group();
    amido.position.y = glicogenio.position.y = celulose.position.y = Y;
    cena.add(amido, glicogenio, celulose);
    // amido: hélice
    let ant = null;
    for (let i = 0; i < 22; i++) {
      const a = i * 0.55;
      const p = new THREE.Vector3(Math.cos(a) * 1.4, i * 0.32 - 3.4, Math.sin(a) * 1.4);
      const r = anel("amido", mat(CORES.roxo), 0.3); r.position.copy(p); r.lookAt(0, p.y, 0); amido.add(r);
      if (ant) amido.add(marcar(tubo(ant.toArray(), p.toArray(), 0.05, matLig), "amido"));
      ant = p;
    }
    // glicogênio: árvore ramificada
    function ramo(origem, dir, n, nivel) {
      let p = origem.clone();
      for (let i = 0; i < n; i++) {
        const q = p.clone().add(dir.clone().multiplyScalar(0.75));
        glicogenio.add(marcar(tubo(p.toArray(), q.toArray(), 0.05, matLig), "glicogenio"));
        const r = anel("glicogenio", mat(CORES.verde), 0.26); r.position.copy(q); glicogenio.add(r);
        if (nivel < 3 && i === 1) ramo(q, dir.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), 0.8).applyAxisAngle(new THREE.Vector3(0, 1, 0), 1.2), n - 1, nivel + 1);
        if (nivel < 3 && i === 2) ramo(q, dir.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), -0.8).applyAxisAngle(new THREE.Vector3(0, 1, 0), -1.1), n - 1, nivel + 1);
        p = q;
      }
    }
    ramo(new THREE.Vector3(0, -3.5, 0), new THREE.Vector3(0, 1, 0), 4, 0);
    // celulose: 4 cadeias retas paralelas com ligações de hidrogênio
    const matPonte = mat(CORES.menta, { transparent: true, opacity: 0.6 });
    for (let c = 0; c < 4; c++) {
      for (let i = 0; i < 9; i++) {
        const p = [i * 0.8 - 3.2, c * 1.0 - 1.5, 0];
        const r = anel("celulose", mat(CORES.laranja), 0.3); r.position.set(...p); r.rotation.z = i % 2 ? Math.PI : 0; celulose.add(r);
        if (i) celulose.add(marcar(tubo([p[0] - 0.8, p[1], 0], p, 0.05, matLig), "celulose"));
        if (c < 3 && i % 2 === 0) celulose.add(marcar(tubo([p[0], p[1] + 0.32, 0], [p[0], p[1] + 0.68, 0], 0.025, matPonte), "celulose"));
      }
    }
    const rots = { 3: rotulo("amido · vegetais", { cor: "#3815E8", altura: 0.55 }), 4: rotulo("glicogênio · animais e fungos", { cor: "#1C8D70", altura: 0.55 }), 5: rotulo("celulose · parede celular", { cor: "#E07A00", altura: 0.55 }) };
    Object.values(rots).forEach((r) => { r.position.set(0, Y + 4.4, 0); cena.add(r); });

    return {
      animar(dt, passo, t, k) {
        // distância entre as glicoses: 0 separadas, 1 unidas
        let uniao = 0, agua = 0; // agua: 0 escondida, 1 saindo, 2 entrando
        if (passo === 1) { uniao = 0.5 * suave(limitar(t / 1.5)); agua = suave(limitar((t - 1) / 2)); }
        else if (passo === 2) uniao = 0.5 + 0.5 * suave(limitar(t / 1));
        else if (passo === 6) { uniao = 1 - suave(limitar((t - 1.2) / 1.5)); agua = 1 - suave(limitar(t / 1.4)); }
        const x = 2.2 - 1.1 * uniao;
        const visDupla = passo <= 2 || passo === 6 || passo === 0;
        g1.visible = g2.visible = visDupla;
        g1.position.set(-x, 0, 0); g2.position.set(x, 0, 0);
        g1.rotation.y = g2.rotation.y = Math.sin(t * 0.6) * 0.15;
        lig.visible = visDupla && uniao > 0.95;
        ag.visible = rotAgua.visible = visDupla && agua > 0.02 && (passo === 1 || passo === 6);
        ag.position.set(0, 0.2 + agua * (passo === 6 ? 1.6 : 1.8), 0.4);
        rotAgua.position.copy(ag.position).add(new THREE.Vector3(0, 0.55, 0));
        rotMalt.visible = passo === 2;
        rotG1.visible = rotG2.visible = visDupla && uniao < 0.6;
        rotG1.position.set(-x, -1, 0); rotG2.position.set(x, -1, 0);
        // polissacarídeos aparecem um por passo
        [[amido, 3], [glicogenio, 4], [celulose, 5]].forEach(([g, p]) => {
          const alvo = passo === p ? 1 : 0.001;
          g.scale.setScalar(g.scale.x + (alvo - g.scale.x) * k);
          g.visible = g.scale.x > 0.01;
          if (passo === p) g.rotation.y += dt * 0.25;
          rots[p].visible = passo === p;
        });
      },
    };
  },
});
