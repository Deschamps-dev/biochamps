// Ficha interativa: bloco de pele em corte, renovação da epiderme, suor e graus de queimadura
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  cornea: { nome: "Camada córnea", curto: "Camada córnea", texto: "Células mortas, achatadas e cheias de queratina. Protege contra atrito e perda de água." },
  epiderme: { nome: "Epiderme", curto: "Epiderme", texto: "Tecido epitelial estratificado, sem vasos. Renova-se a partir da camada basal, onde ficam também os melanócitos." },
  derme: { nome: "Derme", curto: "Derme", texto: "Tecido conjuntivo com colágeno, elastina, vasos, nervos, glândulas e folículos pilosos." },
  hipoderme: { nome: "Hipoderme", curto: "Hipoderme", texto: "Rica em células de gordura. Fica abaixo da pele: guarda energia, isola do frio e amortece choques." },
  pelo: { nome: "Pelo", curto: "Pelo", texto: "Formado por células queratinizadas. Nasce no folículo piloso." },
  sudoripara: { nome: "Glândula sudorípara", curto: "Glândula do suor", texto: "Exócrina. O suor sobe por um ducto e, ao evaporar, resfria o corpo." },
  sebacea: { nome: "Glândula sebácea", curto: "Glândula sebácea", texto: "Libera sebo no folículo piloso. A secreção é holócrina: a célula inteira se desfaz." },
  vaso: { nome: "Vasos sanguíneos", curto: "Vasos", texto: "Nutrem a derme e, por difusão, a epiderme. Dilatam-se no calor e se contraem no frio." },
  nervo: { nome: "Nervo", curto: "Nervo", texto: "Leva informações de toque, temperatura e dor ao sistema nervoso central." },
  celula: { nome: "Célula da epiderme", texto: "Nasce na camada basal, sobe, acumula queratina, morre e descama." },
  suor: { nome: "Suor", texto: "Água com sais e outras substâncias. A evaporação retira calor da pele." },
  lesao: { nome: "Área queimada", texto: "Quanto mais profunda a queimadura, mais grave. Resfrie com água corrente, cubra com pano limpo e procure atendimento." },
};
const PASSOS = [
  { titulo: "Um bloco de pele", texto: "Epiderme, derme e, abaixo delas, a hipoderme. Toque nas camadas, no pelo, nas glândulas e nos vasos.", cam: [4.5, 3, 9], olhar: [0, 0, 0] },
  { titulo: "1. A epiderme se renova", texto: "As células nascem por mitose na camada basal, sobem, enchem-se de queratina e morrem. Na superfície, descamam.", cam: [0.6, 2.4, 7], olhar: [0, 1.5, 1] },
  { titulo: "2. A derme sustenta e nutre", texto: "É tecido conjuntivo, com vasos, nervos e glândulas. Como a epiderme não tem vasos, um arranhão superficial não sangra.", cam: [2, 1, 7.5], olhar: [0, 0, 0.8] },
  { titulo: "3. Suor: ar-condicionado natural", texto: "No calor, os vasos se dilatam e as glândulas produzem suor. Ao evaporar, ele retira calor do corpo.", cam: [2, 2.6, 8], olhar: [0, 0.8, 0.5] },
  { titulo: "4. Queimaduras", texto: "1º grau: só a epiderme. 2º grau: chega à derme e forma bolhas. 3º grau: destrói toda a pele. Água corrente, pano limpo e atendimento. Nunca estoure bolhas.", cam: [0.5, 3.4, 9], olhar: [0, 0.6, 0.5] },
];
iniciarFicha({
  partes: PARTES, chips: ["cornea", "epiderme", "derme", "hipoderme", "pelo", "sudoripara", "sebacea", "vaso", "nervo"], passos: PASSOS,
  rotuloComecar: "Explorar a pele ›", girarNoInicio: false, distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const L = 5, P = 2.4, zf = P / 2;
    const bloco = (y0, y1, m, parte) => { const b = new THREE.Mesh(new THREE.BoxGeometry(L, y1 - y0, P), m); b.position.y = (y0 + y1) / 2; cena.add(marcar(b, parte)); return b; };
    bloco(1.95, 2.15, mat(0xf0c9a4), "cornea"); bloco(1.25, 1.95, mat(0xd99a72), "epiderme"); bloco(1.12, 1.25, mat(0x8a5136), "epiderme");
    bloco(-1.3, 1.12, mat(0xf3a7a7), "derme"); bloco(-2.4, -1.3, mat(0xffe08a), "hipoderme");
    // células de gordura na face da hipoderme
    for (let i = 0; i < 26; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), mat(0xffd45c)); g.position.set(-2.2 + (i % 9) * 0.55 + (Math.floor(i / 9) % 2) * 0.25, -1.58 - Math.floor(i / 9) * 0.32, zf - 0.08); if (g.position.x < 2.3) cena.add(marcar(g, "hipoderme")); }
    const curva = (pts, r, cor, parte, seg = 60) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 10), typeof cor === "number" ? mat(cor) : cor); cena.add(marcar(m, parte)); return m; };
    // fibras de colágeno
    for (let i = 0; i < 5; i++) curva([[-2.4, 0.7 - i * 0.42, zf + 0.01], [-1, 0.85 - i * 0.42, zf + 0.01], [0.6, 0.6 - i * 0.42, zf + 0.01], [2.4, 0.8 - i * 0.42, zf + 0.01]], 0.025, 0xffd9d9, "derme");
    // pelo e glândula sebácea
    curva([[-1.25, -0.7, zf + 0.05], [-1.05, 0.8, zf + 0.05], [-0.8, 2.15, zf + 0.05]], 0.17, 0xc97c5d, "pelo"); curva([[-1.25, -0.6, zf + 0.2], [-1.05, 0.8, zf + 0.2], [-0.8, 2.1, zf + 0.2], [-0.3, 3.7, zf]], 0.07, 0x3b2418, "pelo");
    const bulbo = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 14), mat(0xc97c5d)); bulbo.position.set(-1.27, -0.75, zf + 0.05); cena.add(marcar(bulbo, "pelo"));
    [[-1.5, 0.62, 0.2], [-1.62, 0.42, 0.18], [-1.42, 0.38, 0.17]].forEach(([x, y, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(0xf2e05c)); s.position.set(x, y, zf + 0.08); cena.add(marcar(s, "sebacea")); });
    // glândula sudorípara: novelo + ducto
    const nov = []; for (let i = 0; i < 60; i++) { const a = i * 0.7; nov.push([1.1 + Math.cos(a) * 0.28 * (0.6 + 0.4 * Math.sin(i * 0.31)), -0.85 + Math.sin(i * 0.23) * 0.26, zf + 0.1 + Math.sin(a) * 0.16]); }
    curva(nov, 0.06, CORES.roxo, "sudoripara", 240); const duc = [[1.1, -0.65, zf + 0.12], [1.2, 0, zf + 0.12], [1.05, 0.7, zf + 0.12], [1.15, 1.4, zf + 0.12], [1.1, 2.17, zf + 0.12]]; curva(duc, 0.07, CORES.roxo, "sudoripara");
    const cd = new THREE.CatmullRomCurve3(duc.map((p) => new THREE.Vector3(...p)));
    // vasos e nervo
    const mV = mat(0xd3222a), mV2 = mat(0x2c5fd6); const vasos = [curva([[-2.45, -1.05, zf + 0.06], [-0.6, -1.12, zf + 0.06], [2.45, -1.1, zf + 0.06]], 0.09, mV, "vaso"), curva([[-2.45, -1.27, zf + 0.06], [0, -1.3, zf + 0.06], [2.45, -1.28, zf + 0.06]], 0.09, mV2, "vaso")];
    [-0.3, 2].forEach((x) => { vasos.push(curva([[x, -1.1, zf + 0.06], [x + 0.05, 0, zf + 0.06], [x + 0.1, 0.95, zf + 0.06], [x + 0.25, 0.95, zf + 0.06], [x + 0.27, 0, zf + 0.06], [x + 0.25, -1.25, zf + 0.06]], 0.045, mV, "vaso")); });
    curva([[0.45, -2.3, zf + 0.12], [0.45, -0.8, zf + 0.12], [0.55, 0.3, zf + 0.12], [0.45, 1.05, zf + 0.12]], 0.05, 0xf2c200, "nervo"); [[0.3, 1.1], [0.6, 1.1]].forEach(([x, y]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 9), mat(0xf2c200)); s.position.set(x, y - 0.05, zf + 0.12); cena.add(marcar(s, "nervo")); });
    // células em renovação
    const cels = Array.from({ length: 30 }, (_, i) => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), mat(0xffb48a)); c.userData.f = (i * 0.618) % 1; c.position.set(-0.45 + ((i * 0.37) % 1) * 1.4, 0, zf + 0.08); cena.add(marcar(c, "celula")); return c; });
    const gotas = Array.from({ length: 10 }, (_, i) => { const g = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 9), mat(0x4aa3ff, { transparent: true, opacity: 0.9 })); g.userData.f = i / 10; cena.add(marcar(g, "suor")); return g; });
    const rots = [["epiderme", 1.65, "#A5532B"], ["derme", -0.1, "#C0434A"], ["hipoderme", -1.85, "#8A6700"]].map(([n, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.42 }); r.position.set(-2.0, y, zf + 0.55); cena.add(r); return r; });
    // queimaduras
    const q = new THREE.Group(); cena.add(q); const mq = [mat(0xff5a4a), mat(0xc22a22), mat(0x3a2420)];
    [[-1.7, 1.2, 0], [0, 0.35, 1], [1.7, -1.25, 2]].forEach(([x, fundo, i]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.2 - fundo, 0.9), mq[i]); b.position.set(x, (2.2 + fundo) / 2, zf - 0.1); q.add(marcar(b, "lesao")); const r = rotulo(i + 1 + "º grau", { cor: ["#D8433A", "#A5231D", "#3A2420"][i], altura: 0.42 }); r.position.set(x, 3.2, zf + 0.7); q.add(r); });
    [[-0.25, 0.26], [0.2, 0.33]].forEach(([x, r]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(0xffc9b0, { transparent: true, opacity: 0.8 })); b.position.set(x, 2.22, zf - 0.05); q.add(marcar(b, "lesao")); });
    return {
      animar(dt, passo, t) {
        rots.forEach((r) => (r.visible = passo === 0)); q.visible = passo === 4;
        cels.forEach((c) => { c.visible = passo === 1; const f = (c.userData.f + t * 0.07) % 1; c.position.y = 1.22 + f * 1.25; c.scale.set(1 + f * 0.7, 1 - f * 0.65, 1); c.material.color.setHex(f > 0.75 ? 0xf0d9c0 : f < 0.1 ? 0xff7a4a : 0xffb48a); });
        gotas.forEach((g) => { g.visible = passo === 3; const f = (g.userData.f + t * 0.14) % 1; if (f < 0.75) { cd.getPoint(limitar(f / 0.75), g.position); g.position.z += 0.08; g.scale.setScalar(1); } else { const v = (f - 0.75) / 0.25; g.position.set(1.1 + Math.sin(v * 9) * 0.1, 2.25 + v * 1.1, zf + 0.12); g.scale.setScalar(1.3 * (1 - v) + 0.01); } });
        vasos.forEach((v) => { v.scale.z = 1; v.position.z = passo === 3 ? 0.05 * Math.abs(Math.sin(t * 2)) : 0; });
      },
    };
  },
});
