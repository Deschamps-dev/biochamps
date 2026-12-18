// Ficha interativa: a segregação independente (2ª lei de Mendel) na metáfase I da meiose
import { iniciarFicha, CORES, suave } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  celula: { nome: "Célula VvRr", curto: "Célula", texto: "Célula diploide de uma planta di-híbrida: tem um par de homólogos com o gene da cor (V/v) e outro par, diferente, com o gene da forma (R/r)." },
  parv: { nome: "Par da cor (V/v)", curto: "Par V/v", texto: "Cromossomos homólogos com o gene da cor da semente: V (amarela) em um, v (verde) no outro. Cada um já está duplicado (duas cromátides)." },
  parr: { nome: "Par da forma (R/r)", curto: "Par R/r", texto: "Outro par de homólogos, com o gene da forma: R (lisa) e r (rugosa)." },
  fuso: { nome: "Placa equatorial", texto: "Na metáfase I, os pares de homólogos se alinham no meio da célula. Cada par se orienta ao acaso, sem depender do outro." },
};

const PASSOS = [
  { titulo: "Dois genes, dois pares de cromossomos", texto: "Uma célula VvRr na metáfase I da meiose. Gire e toque nos cromossomos.", cam: [0, 2, 9], olhar: [0, 0, 0] },
  { titulo: "1. Os pares na placa equatorial", texto: "Os homólogos de cada par ficam lado a lado no equador da célula. Um homólogo de cada par vai para cada polo.", cam: [0, 1.5, 6.5], olhar: [0, 0, 0] },
  { titulo: "2. Arranjo 1", texto: "V e R do mesmo lado: depois da meiose, a célula forma gametas VR e vr.", cam: [0, 1.5, 7], olhar: [0, 0, 0] },
  { titulo: "3. Arranjo 2", texto: "O par R/r pode girar: agora V fica do lado de r. A célula forma gametas Vr e vR. Os dois arranjos são igualmente prováveis.", cam: [0, 1.5, 7], olhar: [0, 0, 0] },
  { titulo: "4. Quatro gametas, 25% cada", texto: "Somando muitas células: VR, Vr, vR e vr, na mesma proporção. Esta é a base da 2ª lei: os pares se separam de forma independente.", cam: [0, -0.5, 12], olhar: [0, -2.4, 0] },
  { titulo: "5. F2: 9 : 3 : 3 : 1", texto: "Quatro tipos de gameta de cada genitor geram 16 combinações: 9 amarelas lisas, 3 amarelas rugosas, 3 verdes lisas e 1 verde rugosa.", cam: [0, 9, 5], olhar: [0, -3, 2] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["parv", "parr", "fuso"],
  passos: PASSOS,
  rotuloComecar: "Entrar na meiose ›",
  distMin: 3, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const membrana = new THREE.Mesh(new THREE.SphereGeometry(3.2, 40, 28), mat(0xd9d4ff, { transparent: true, opacity: 0.18, depthWrite: false }));
    cena.add(marcar(membrana, "celula"));
    const placa = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.02, 48), mat(CORES.menta, { transparent: true, opacity: 0.25 }));
    placa.rotation.z = Math.PI / 2;
    cena.add(marcar(placa, "fuso"));

    // cromossomo duplicado: duas cromátides com uma faixa (o gene)
    const cromossomo = (cor, letra, comp) => {
      const g = new THREE.Group();
      const m = mat(cor);
      for (const s of [-1, 1]) {
        const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, comp, 6, 14), m);
        c.position.x = s * 0.15;
        g.add(c);
        const f = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.12, 14), mat(0xffffff));
        f.position.set(s * 0.15, comp * 0.25, 0);
        g.add(f);
      }
      const r = rotulo(letra, { cor: null, letra: "#141414", altura: 0.42 });
      r.position.set(0, comp / 2 + 0.45, 0);
      g.add(r);
      return g;
    };
    const par = (parte, y, comp, corA, corB, A, a) => {
      const g = new THREE.Group();
      const c1 = cromossomo(corA, A, comp); c1.position.x = -0.42; c1.rotation.z = Math.PI / 2;
      const c2 = cromossomo(corB, a, comp); c2.position.x = 0.42; c2.rotation.z = -Math.PI / 2;
      g.add(c1, c2);
      g.position.y = y;
      return marcar(g, parte);
    };
    const pv = par("parv", 0.9, 1.4, 0xe0a800, 0x6abf4b, "V", "v");
    const pr = par("parr", -0.9, 1.0, 0x8a5cf6, 0x3effb6, "R", "r");
    cena.add(pv, pr);

    // gametas
    const gametas = ["VR", "Vr", "vR", "vr"].map((g, i) => {
      const o = new THREE.Group();
      o.add(new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 16), mat(0xffffff, { transparent: true, opacity: 0.35, depthWrite: false })));
      const r = rotulo(g, { altura: 0.38, depthTest: false }); r.position.set(0, 0.05, 0.5); o.add(r);
      o.position.set(-3.3 + i * 2.2, -4.2, 0);
      o.visible = false;
      cena.add(o);
      return o;
    });
    const r25 = rotulo("25% cada", { cor: "#1C8D70", altura: 0.4 }); r25.position.set(0, -5.1, 0); r25.visible = false; cena.add(r25);

    // F2: 16 ervilhas
    const ervilhas = [];
    const geo = new THREE.SphereGeometry(0.3, 18, 14);
    const cores = { AL: 0xf2c94c, AR: 0xe0b040, VL: 0x6abf4b, VR: 0x4f9a36 };
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const v = i < 2 || j < 2 ? (i % 2 === 0 || j % 2 === 0) : false; // placeholder, recalculado abaixo
      ervilhas.push({ i, j });
    }
    const gam = ["VR", "Vr", "vR", "vr"];
    const objsF2 = ervilhas.map(({ i, j }) => {
      const a = gam[i], b = gam[j];
      const amarela = a[0] === "V" || b[0] === "V";
      const lisa = a[1] === "R" || b[1] === "R";
      const m = new THREE.Mesh(geo, mat(amarela ? 0xf2c94c : 0x6abf4b, { roughness: 0.4 }));
      if (!lisa) { m.scale.set(1, 0.8, 1); m.material.roughness = 1; m.material.flatShading = true; }
      m.position.set(-2.1 + j * 1.4, -3.4, -0.4 + i * 1.4);
      m.visible = false;
      cena.add(m);
      return m;
    });
    const r9 = rotulo("9 : 3 : 3 : 1", { cor: "#3815E8", altura: 0.5 }); r9.position.set(0, -2.2, 5); r9.visible = false; cena.add(r9);

    let giro = 0;
    return {
      animar(dt, passo, t, k) {
        const alvoGiro = passo === 3 ? Math.PI : 0;
        giro += (alvoGiro - giro) * k * 0.8;
        pr.rotation.y = giro;
        const meio = passo >= 4;
        [membrana, placa, pv, pr].forEach((o) => (o.visible = passo < 5));
        gametas.forEach((g, i) => { g.visible = passo === 4; g.position.y = -4.2 + Math.sin(t * 2 + i) * 0.08; });
        r25.visible = passo === 4;
        objsF2.forEach((m, n) => { m.visible = passo === 5 && t > n * 0.06; });
        r9.visible = passo === 5;
        // na metáfase, os pares tremem levemente
        pv.position.x = Math.sin(t * 1.5) * 0.03;
        if (meio) pr.rotation.y = giro;
      },
    };
  },
});
