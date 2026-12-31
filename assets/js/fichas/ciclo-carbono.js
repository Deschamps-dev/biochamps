// Ficha interativa: ciclos do carbono e do nitrogênio em uma paisagem
import { iniciarFicha, CORES } from "./palco.js";
import { esfera, cilindro, caixa, grupo, nome, tubinho, curva, fila, ale } from "./formas.js";
import { arvore, capim, nuvem, solBola, bicho, peixe, cogumelo } from "./natureza.js";

const PARTES = {
  ar: { nome: "Atmosfera", curto: "Ar", texto: "Tem 78% de N₂ e cerca de 0,04% de CO₂. Pouco CO₂ já basta para mudar o clima." },
  arvore: { nome: "Árvore", texto: "Retira CO₂ na fotossíntese e devolve uma parte na respiração, de dia e de noite." },
  vaca: { nome: "Animais", texto: "Obtêm carbono e nitrogênio ao comer. Devolvem CO₂ ao respirar." },
  fungo: { nome: "Decompositores", texto: "Fungos e bactérias devolvem CO₂ ao ar e amônia ao solo." },
  fabrica: { nome: "Fábrica", texto: "A queima de combustíveis fósseis lança no ar carbono guardado há milhões de anos." },
  petroleo: { nome: "Combustível fóssil", curto: "Petróleo", texto: "Restos de seres vivos antigos, transformados sob a terra ao longo de milhões de anos." },
  mar: { nome: "Oceano", texto: "Absorve cerca de 27% do CO₂ emitido pelos seres humanos e fica mais ácido." },
  raiz: { nome: "Raiz com nódulos", curto: "Nódulos", texto: "Neles vivem bactérias Rhizobium, que fixam o nitrogênio do ar em mutualismo com a planta." },
};
const V = { cam: [0, 2.2, 10.8], olhar: [0, 0.8, 0] };
const PASSOS = [
  { titulo: "Para onde vai cada átomo?", texto: "Toque nas partes da paisagem. As moléculas estão muito ampliadas.", ...V },
  { titulo: "1. Fotossíntese: sai do ar", texto: "As plantas retiram CO₂ do ar e usam o carbono para fabricar açúcares, madeira e folhas.", cam: [-1.8, 2.2, 7.6], olhar: [-2, 1.3, 0] },
  { titulo: "2. Respiração e decomposição: volta ao ar", texto: "Plantas, animais e decompositores liberam CO₂. Esse vaivém natural é quase equilibrado.", cam: [-1.2, 2, 8], olhar: [-1.3, 0.9, 0] },
  { titulo: "3. Combustíveis fósseis", texto: "A queima devolve em poucas décadas um carbono que levou milhões de anos para se acumular. Em 2025, o ar tinha 426,8 ppm de CO₂, 53% a mais que antes da indústria.", cam: [1.6, 1.4, 8], olhar: [1.4, 0.5, 0] },
  { titulo: "4. O mar fica mais ácido", texto: "Parte do CO₂ se dissolve na água e forma ácido carbônico. Corais e moluscos têm mais dificuldade para formar esqueletos e conchas.", cam: [3.4, 1.6, 6.8], olhar: [3.3, -0.1, 0] },
  { titulo: "5. Nitrogênio: a fixação", texto: "O N₂ do ar não serve para as plantas. Bactérias dos nódulos o transformam em amônia. Em troca, recebem açúcares.", cam: [-0.1, 0.4, 5.4], olhar: [-0.1, -0.3, 0] },
  { titulo: "6. Nitrificação e desnitrificação", texto: "No solo, bactérias nitrificantes transformam amônia em nitrito e nitrato, que a raiz absorve. As desnitrificantes devolvem N₂ ao ar.", cam: [-0.1, 0.4, 5.4], olhar: [-0.1, -0.3, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["ar", "arvore", "vaca", "fungo", "fabrica", "petroleo", "mar", "raiz"], passos: PASSOS, envolventes: ["mar"],
  rotuloComecar: "Seguir o carbono ›", girarNoInicio: false, distMin: 3, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena); g.add(caixa(6.6, 0.1, 3, mat(0x6fbf73), [-1, 0, 0]), caixa(6.6, 0.9, 2.98, mat(0x9a7048), [-1, -0.5, 0]), caixa(6.6, 0.7, 2.98, mat(0x6b5a50), [-1, -1.3, 0]), caixa(2.4, 0.4, 2.98, mat(0xe0c890), [3.5, -1.45, 0]));
    g.add(marcar(caixa(2.4, 1.15, 2.96, mat(0x2c8fd8, { transparent: true, opacity: 0.4, depthWrite: false }), [3.5, -0.68, 0]), "mar"));
    const sol = solBola(0.42); sol.position.set(-4, 3.6, -1); g.add(sol); const nv = [nuvem(mat, 0xffffff, 0.9), nuvem(mat, 0xf2f6ff, 0.75)]; nv[0].position.set(0.2, 3.4, -0.7); nv[1].position.set(3.4, 3.2, -0.7); nv.forEach((n) => g.add(marcar(n, "ar")));
    [[-3.3, -0.3, 1.8, 0.85], [-2.4, -0.8, 1.4, 0.65]].forEach(([x, z, alt, copa]) => { const a = arvore(mat, { alt, copa }); a.position.set(x, 0.05, z); g.add(marcar(a, "arvore")); });
    const vaca = bicho(mat, 0xf2f0ea, { e: 0.95, rabo: 0.25, manchas: 9, focinho: 0.11 }); vaca.position.set(-1.35, 0.05, 0.5); g.add(marcar(vaca, "vaca")); const fg = grupo(g); [[-2.75, 1.0], [-2.5, 1.15], [-2.95, 1.2]].forEach(([x, z], i) => { const c = cogumelo(mat, 0xc2562e, 1 + i * 0.2); c.position.set(x, 0.05, z); fg.add(c); }); const tr = cilindro(0.11, 0.11, 0.8, mat(0x7a5230), [-2.7, 0.15, 0.8], 12); tr.rotation.z = Math.PI / 2; fg.add(tr); marcar(fg, "fungo");
    const fab = grupo(g); fab.add(caixa(1.1, 0.7, 0.9, mat(0xb9bcc8), [0, 0.35, 0]), cilindro(0.11, 0.14, 1.5, mat(0xc2562e), [0.3, 0.95, -0.15], 16), cilindro(0.09, 0.12, 1.2, mat(0xc2562e), [-0.1, 0.85, -0.15], 16), caixa(0.2, 0.2, 0.03, mat(0xffd23c), [-0.3, 0.4, 0.46]), caixa(0.2, 0.2, 0.03, mat(0xffd23c), [0.05, 0.4, 0.46])); fab.position.set(1.45, 0.05, -0.1); marcar(fab, "fabrica");
    g.add(marcar(esfera(0.6, mat(0x141414), [1.4, -1.28, 1.05], [1.4, 0.42, 0.8], 24), "petroleo"), cilindro(0.04, 0.04, 1.2, mat(0x7a7f8c), [1.45, -0.55, 1.3], 10));
    // feijoeiro com raiz e nódulos na face do corte
    const fz = 1.52, rz = grupo(g), mR = mat(0xe8d5a8); rz.add(tubinho([[-0.1, 0.9, fz], [-0.12, 0.4, fz], [-0.1, 0, fz], [-0.1, -0.5, fz], [-0.08, -0.85, fz]], 0.035, mR, false, 30)); [[-0.65, -0.55], [0.45, -0.5], [-0.5, -0.8], [0.35, -0.8]].forEach(([x, y]) => rz.add(tubinho([[-0.1, y * 0.35, fz], [(x - 0.1) / 2, y * 0.7, fz], [x, y, fz]], 0.022, mR, false, 14))); const nod = [[-0.38, -0.34], [-0.52, -0.47], [0.16, -0.3], [0.32, -0.42], [-0.3, -0.6], [0.14, -0.62], [-0.1, -0.72]].map(([x, y]) => { const n = esfera(0.065, mat(0xff8aa0), [x, y, fz + 0.03], [1, 1, 1], 14); rz.add(n); return n; }); [[-0.35, 0.55, 0.5], [0.15, 0.7, -0.5], [-0.3, 0.88, 0.5], [0.08, 0.98, -0.4]].forEach(([x, y, r]) => { const f = esfera(0.17, mat(0x3f9a46), [x, y, fz], [1.2, 0.75, 0.25], 14); f.rotation.z = r; rz.add(f); }); marcar(rz, "raiz");
    const px = peixe(mat, 0xe07a00, 0.8); g.add(marcar(px, "mar")); const cor = grupo(g); for (let i = 0; i < 6; i++) { const a = (i - 2.5) * 0.35; cor.add(tubinho([[0, 0, 0], [a * 0.4, 0.2, 0], [a * 0.7, 0.42, ale(i) * 0.2]], 0.045, mat(0xff7a8a), false, 10)); } cor.position.set(4, -1.25, 0.8); marcar(cor, "mar");
    // moléculas
    const co2 = () => { const m = new THREE.Group(); m.add(esfera(0.055, mat(0x33343c), [0, 0, 0], [1, 1, 1], 10), esfera(0.045, mat(0xe0342a), [0.085, 0, 0], [1, 1, 1], 10), esfera(0.045, mat(0xe0342a), [-0.085, 0, 0], [1, 1, 1], 10)); return m; }, n2 = () => { const m = new THREE.Group(); m.add(esfera(0.055, mat(CORES.roxo), [0.045, 0, 0], [1, 1, 1], 10), esfera(0.055, mat(CORES.roxo), [-0.045, 0, 0], [1, 1, 1], 10)); return m; }, bola = (c, r = 0.05) => () => esfera(r, mat(c), [0, 0, 0], [1, 1, 1], 10);
    const F = (p, n, pts, f, vel = 0.13, esp = 0.35) => [p, fila(g, n, curva(pts), f, { vel, espalhar: esp })];
    const filas = [F([1], 14, [[-0.6, 3.1, 0.6], [-1.8, 2.8, 0.8], [-2.8, 2.2, 0.5]], co2), F([2], 6, [[-3.3, 2.4, 0.5], [-3.2, 3, 0.7], [-2.4, 3.6, 0.6]], co2, 0.12), F([2], 7, [[-0.65, 0.75, 0.6], [-0.4, 1.6, 0.8], [-0.7, 3.1, 0.6]], co2, 0.13, 0.2), F([2], 7, [[-2.7, 0.4, 1.1], [-2.2, 1.3, 1.3], [-1.9, 3.1, 0.8]], co2, 0.12, 0.2), F([3], 9, [[1.45, -1.2, 1.55], [1.45, -0.5, 1.55], [1.45, 0.2, 1.4], [1.45, 0.5, 0.8]], bola(0x141414, 0.06), 0.2, 0.05), F([3], 20, [[1.75, 1.85, -0.1], [1.9, 2.5, 0.2], [1.2, 3.1, 0.5], [0, 3.5, 0.7]], co2, 0.14, 0.45), F([4], 14, [[2.6, 2.8, 0.8], [3.1, 1.6, 0.9], [3.4, 0.2, 0.8], [3.5, -0.8, 0.8]], co2, 0.13, 0.4), F([5], 12, [[0.9, 2, 1.7], [0.7, 0.9, 1.75], [0.45, 0, 1.68], [0.24, -0.36, 1.66]], n2, 0.16, 0.12), F([5], 6, [[-0.1, 0.8, 1.6], [-0.1, 0.1, 1.62], [-0.35, -0.35, 1.62]], bola(0xffc83c, 0.035), 0.2, 0.02), F([6], 6, [[-0.95, -0.8, 1.6], [-0.72, -0.74, 1.62], [-0.45, -0.55, 1.62], [-0.1, -0.2, 1.62], [-0.1, 0.6, 1.62]], bola(CORES.verde, 0.045), 0.16, 0.03), F([6], 9, [[0.85, -0.75, 1.62], [1.0, -0.1, 1.68], [0.9, 0.8, 1.7], [1.05, 1.9, 1.6]], n2, 0.14, 0.1)];
    const amon = [0, 1, 2, 3].map((i) => { const m = esfera(0.055, mat(CORES.laranja), [-1.95 + i * 0.17, -0.8 + (i % 2) * 0.1, 1.55], [1, 1, 1], 10); g.add(m); return m; }), nitr = [0, 1, 2, 3].map((i) => { const m = esfera(0.055, mat(0xb0c83c), [-1.35 + i * 0.12, -0.8 + (i % 2) * 0.1, 1.55], [1, 1, 1], 10); g.add(m); return m; });
    const L = [[1, "CO₂", [-1.3, 3.2, 0.9], "#33343C", 0.4], [2, "respiração", [-0.2, 2.1, 1], "#33343C", 0.32], [2, "decomposição", [-2.9, 1.55, 1.6], "#7A4A20", 0.32], [3, "petróleo", [2.5, -1.25, 1.7], "#141414", 0.32], [3, "CO₂ antigo", [2.6, 2.7, 0.7], "#33343C", 0.36], [4, "CO₂", [3.9, 1.6, 1], "#33343C", 0.34], [4, "água mais ácida", [3.3, -0.35, 1.6], "#B4300A", 0.28], [5, "N₂ do ar", [1.15, 1.25, 1.8], "#3815E8", 0.24], [5, "amônia", [-0.95, -0.62, 1.7], "#A65200", 0.2], [5, "açúcares", [-0.75, 0.32, 1.75], "#8A6700", 0.2], [6, "amônia", [-1.7, -0.5, 1.75], "#A65200", 0.17], [6, "nitrito", [-1.17, -1.0, 1.75], "#5F7000", 0.17], [6, "nitrato", [-0.75, -0.5, 1.75], "#1C8D70", 0.17], [6, "N₂ volta ao ar", [1.0, 1.3, 1.8], "#3815E8", 0.22]].map(([p, x, q, c, h]) => [p, nome(g, x, q, c, h)]);
    return {
      animar(dt, passo, t) {
        const T = performance.now() / 1000; filas.forEach(([ps, f]) => f.andar(T, ps.includes(passo))); L.forEach(([p, r]) => (r.visible = p === passo)); amon.concat(nitr).forEach((m, i) => { m.visible = passo === 6; m.scale.setScalar(1 + 0.2 * Math.sin(T * 3 + i)); });
        nod.forEach((n, i) => n.scale.setScalar(passo === 5 ? 1.15 + 0.2 * Math.sin(T * 3 + i) : 1)); nv.forEach((n, i) => (n.position.x = (i ? 3.4 : 0.2) + 0.2 * Math.sin(T * 0.3 + i)));
        const a = T * 0.5; px.position.set(3.45 + Math.cos(a) * 0.7, -0.6 + 0.1 * Math.sin(T), Math.sin(a) * 0.8); px.rotation.y = -a - Math.PI / 2; const ac = passo === 4 ? Math.min(1, t / 6) : 0; cor.children.forEach((m) => m.material.color.setHex(0xff7a8a).lerp(new THREE.Color(0xe8e4dc), ac)); cor.scale.setScalar(1 - 0.25 * ac);
      },
    };
  },
});
