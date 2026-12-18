// Ficha interativa: o cruzamento de Mendel (cor da semente da ervilha), da geração P à F2
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, placa } from "./rotulos.js";

const AMARELA = 0xf2c94c, VERDE = 0x6abf4b;
const PARTES = {
  vv_pura: { nome: "Ervilha amarela pura (VV)", curto: "VV", texto: "Homozigota dominante. Forma só gametas V. Autofecundada, gera sempre sementes amarelas." },
  verde: { nome: "Ervilha verde (vv)", curto: "vv", texto: "Homozigota recessiva. A cor verde só aparece quando há dois alelos v." },
  hibrida: { nome: "Ervilha amarela híbrida (Vv)", curto: "Vv", texto: "Heterozigota: tem o alelo v, mas é amarela porque V é dominante. Forma gametas V e v, metade de cada." },
  gametas: { nome: "Gametas", texto: "Cada gameta recebe só um alelo do par: é a 1ª lei de Mendel (segregação dos fatores)." },
  quadro: { nome: "Quadro de Punnett", texto: "Combina os gametas de cada genitor. Na F2: 1 VV : 2 Vv : 1 vv, ou seja, 3 amarelas : 1 verde." },
};

const PASSOS = [
  { titulo: "O experimento de Mendel", texto: "Ervilhas da geração P (puras), da F1 e da F2. Gire o modelo e toque nas sementes para ver o genótipo de cada uma.", cam: [0, 8, 10], olhar: [0, 0, 0.4] },
  { titulo: "1. Geração P", texto: "Mendel cruzou plantas puras de semente amarela (VV) com plantas puras de semente verde (vv).", cam: [0, 4, 6.5], olhar: [0, 0.4, -3] },
  { titulo: "2. Gametas da geração P", texto: "Cada gameta leva só um alelo: a planta VV forma gametas V e a planta vv forma gametas v.", cam: [0, 4, 6], olhar: [0, 0.6, -2] },
  { titulo: "3. F1: 100% amarelas", texto: "Todas as sementes da F1 são Vv e amarelas. O alelo v está presente, mas fica escondido: é recessivo.", cam: [0, 4, 5.5], olhar: [0, 0.4, -0.6] },
  { titulo: "4. Gametas da F1", texto: "Cada planta Vv forma dois tipos de gameta, V e v, na mesma proporção (½ cada).", cam: [0, 4.5, 6], olhar: [0, 0.4, 1.2] },
  { titulo: "5. F2: o verde volta", texto: "No quadro de Punnett: 1 VV : 2 Vv : 1 vv. Fenótipos: 3 amarelas : 1 verde. A cor verde reaparece inalterada, o que derruba a ideia de mistura.", cam: [0, 7, 6], olhar: [0, 0, 2.6] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["vv_pura", "verde", "hibrida", "quadro"],
  passos: PASSOS,
  rotuloComecar: "Cruzar as ervilhas ›",
  distMin: 3, distMax: 22,
  construir({ THREE, cena, mat, marcar }) {
    const objs = []; // { o, passo } aparece a partir do passo
    const ervilha = (cor, parte) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.34, 28, 20), mat(cor, { roughness: 0.35 }));
      m.scale.set(1, 0.92, 1);
      g.add(m);
      return marcar(g, parte);
    };
    const add = (o, passo) => { cena.add(o); objs.push({ o, passo, s: passo === 0 ? 1 : 0 }); return o; };
    const etiqueta = (txt, x, y, z, passo, cor = "#3815E8") => { const r = rotulo(txt, { cor, altura: 0.36 }); r.position.set(x, y, z); return add(r, passo); };
    const gameta = (letra, x, z, passo, parte = "gametas") => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), mat(0xffffff, { transparent: true, opacity: 0.55 })));
      const r = rotulo(letra, { cor: letra === "V" ? "#E0A800" : "#1C8D70", altura: 0.3 }); r.position.y = 0.02; g.add(r);
      g.position.set(x, 0.5, z);
      return add(marcar(g, parte), passo);
    };

    // mesa
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(9, 0.2, 10), mat(0xefeff6));
    mesa.position.set(0, -0.15, 0.2);
    cena.add(mesa);

    // geração P
    etiqueta("P", -3.6, 0.6, -3.2, 0, "#141414");
    add(ervilha(AMARELA, "vv_pura"), 0).position.set(-1.4, 0.3, -3.2);
    add(ervilha(VERDE, "verde"), 0).position.set(1.4, 0.3, -3.2);
    etiqueta("VV", -1.4, 0.95, -3.2, 0); etiqueta("vv", 1.4, 0.95, -3.2, 0);
    { const r = rotulo("×", { cor: null, letra: "#141414", altura: 0.5 }); r.position.set(0, 0.4, -3.2); add(r, 0); }
    gameta("V", -1.4, -2.2, 2); gameta("v", 1.4, -2.2, 2);

    // F1
    etiqueta("F1", -3.6, 0.6, -0.8, 0, "#141414");
    for (let i = 0; i < 4; i++) add(ervilha(AMARELA, "hibrida"), 3).position.set(-1.5 + i, 0.3, -0.8);
    etiqueta("Vv · 100% amarelas", 0, 1, -0.8, 3);
    gameta("V", -0.6, 0.3, 4); gameta("v", 0.6, 0.3, 4);

    // F2: quadro de Punnett
    etiqueta("F2", -3.6, 0.6, 2.6, 0, "#141414");
    const tab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.06, 3.6), mat(0xffffff));
    tab.position.set(0.3, 0.02, 2.9);
    add(marcar(tab, "quadro"), 5);
    const linhaMat = mat(CORES.roxo);
    const h1 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 0.05), linhaMat); h1.position.set(0.3, 0.06, 2.9); add(h1, 5);
    const v1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 3.6), linhaMat); v1.position.set(0.3, 0.06, 2.9); add(v1, 5);
    // cabeçalhos
    gameta("V", -0.6, 0.6 + 0, 5).position.set(-0.6, 0.4, 0.75);
    gameta("v", 1.2, 0.6, 5).position.set(1.2, 0.4, 0.75);
    gameta("V", -2.0, 2.0, 5).position.set(-2.0, 0.4, 2.0);
    gameta("v", -2.0, 3.8, 5).position.set(-2.0, 0.4, 3.8);
    const casas = [["VV", AMARELA, "vv_pura", -0.6, 2.0], ["Vv", AMARELA, "hibrida", 1.2, 2.0], ["Vv", AMARELA, "hibrida", -0.6, 3.8], ["vv", VERDE, "verde", 1.2, 3.8]];
    casas.forEach(([g, cor, parte, x, z]) => {
      add(ervilha(cor, parte), 5).position.set(x, 0.38, z);
      const p = placa(g, { cor: null, letra: "#3815E8", tam: 60, altura: 0.32 });
      p.rotation.x = -Math.PI / 2; p.position.set(x, 0.07, z + 0.62);
      add(p, 5);
    });
    etiqueta("3 amarelas : 1 verde", 0.3, 1.4, 4.9, 5, "#1C8D70");

    return {
      animar(dt, passo, t, k) {
        objs.forEach((x) => {
          const alvo = passo === 0 || passo >= x.passo ? 1 : 0;
          x.s += (alvo - x.s) * k;
          const e = Math.max(0.001, x.s);
          if (x.o.isSprite) { x.o.material.opacity = x.s; } else x.o.scale.setScalar(e);
          x.o.visible = x.s > 0.02;
        });
        // gametas da F1 pulsam no passo 4
        objs.filter((x) => x.passo === 4).forEach((x) => (x.o.position.y = 0.5 + (passo === 4 ? 0.12 * Math.sin(t * 4) : 0)));
      },
    };
  },
});
