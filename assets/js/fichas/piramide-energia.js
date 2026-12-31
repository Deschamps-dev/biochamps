// Ficha interativa: pirâmide de energia e a regra dos 10%
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, caixa, grupo, nome, ale } from "./formas.js";
import { arvore, capim, solBola, bicho, ave, seta, cogumelo } from "./natureza.js";

const PARTES = {
  sol: { nome: "Sol", texto: "Fonte da energia que entra em quase todos os ecossistemas." },
  capim: { nome: "Produtores (1º nível)", curto: "Produtores", texto: "O capim transforma luz em energia química pela fotossíntese. É a base da pirâmide." },
  prea: { nome: "Preás: consumidores primários (2º nível)", curto: "Preás", texto: "Herbívoros. Usam boa parte da energia para viver e se aquecer." },
  jaguatirica: { nome: "Jaguatirica: consumidora secundária (3º nível)", curto: "Jaguatirica", texto: "Carnívora. Precisa de muitas presas e de uma área grande." },
  fungo: { nome: "Decompositores", texto: "Fungos e bactérias atuam nos restos de todos os níveis e devolvem os minerais ao solo." },
};
const V = { cam: [0, 2.6, 9], olhar: [0, 1.5, 0] };
const PASSOS = [
  { titulo: "Quem sustenta quem?", texto: "Capim, preá e jaguatirica formam uma cadeia alimentar. Toque em cada andar.", ...V },
  { titulo: "1. A energia entra", texto: "O capim capta a luz do Sol. Vamos imaginar que ele guarda 10.000 kcal disponíveis para quem o come.", ...V },
  { titulo: "2. Só uma parte passa", texto: "Em média, cerca de 10% da energia chega ao nível seguinte: 1.000 kcal nos preás e 100 kcal na jaguatirica. É uma aproximação.", ...V },
  { titulo: "3. Para onde vai o resto?", texto: "A maior parte sai como calor da respiração. O restante fica em fezes e em partes que não foram comidas.", ...V },
  { titulo: "4. E a matéria?", texto: "A energia não volta, mas a matéria circula. Decompositores devolvem ao solo os minerais dos restos, e o capim os reaproveita.", ...V },
  { titulo: "5. Se a jaguatirica some", texto: "Sem o predador, os preás se multiplicam. Eles comem capim demais e, depois, também passam fome. É uma cascata trófica.", ...V },
  { titulo: "6. Uma pirâmide invertida", texto: "A pirâmide de números pode se inverter: uma só árvore sustenta muitos insetos. A pirâmide de energia nunca se inverte.", cam: [0, 2.2, 8], olhar: [0, 1.3, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["sol", "capim", "prea", "jaguatirica", "fungo"], passos: PASSOS,
  rotuloComecar: "Seguir a energia ›", girarNoInicio: false, distMin: 4, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena), inv = grupo(cena);
    const andar = (l, y, cor, p) => { const m = caixa(l, 0.28, 2.4 * (l / 6.4) + 0.5, mat(cor), [0, y, 0]); g.add(marcar(m, p)); return m; };
    andar(6.4, 0, 0x6fbf73, "capim"); andar(4.1, 1.35, 0xffd28a, "prea"); andar(2.2, 2.75, 0xb9a8ff, "jaguatirica");
    const cap = []; for (let i = 0; i < 26; i++) { const c = capim(mat, 7, 0x3f9a46, 0.6); c.position.set(-2.95 + (i % 13) * 0.49, 0.14, i < 13 ? 0.95 : -0.5 + ale(i) * 0.4); g.add(marcar(c, "capim")); cap.push(c); }
    const novoPrea = (x, z, e) => { const p = bicho(mat, 0x9a7048, { e, rabo: 0, focinho: 0.1 }); p.position.set(x, 1.49, z); p.rotation.y = ale(x * 7) > 0.5 ? 0.5 : Math.PI - 0.5; g.add(marcar(p, "prea")); return p; };
    const preas = [-1.5, -0.5, 0.5, 1.5].map((x) => novoPrea(x, 0.35, 0.72)), extra = [-1.75, -1, -0.1, 0.95, 1.75].map((x, i) => novoPrea(x, i % 2 ? -0.55 : 0.95, 0.62));
    const jag = bicho(mat, 0xd9a14a, { e: 1, rabo: 0.55, manchas: 26 }); jag.position.set(-0.08, 2.89, 0); jag.rotation.y = -0.35; g.add(marcar(jag, "jaguatirica"));
    const fungos = [-2.7, -1.2, 0.4, 2.1].map((x, i) => { const c = cogumelo(mat, i % 2 ? 0xc2562e : 0xe0a040, 1.4); c.position.set(x, 0.14, 1.35); g.add(marcar(c, "fungo")); return c; });
    const sol = solBola(0.55); sol.position.set(-3.9, 3.7, -0.6); g.add(marcar(sol, "sol"));
    const mL = mat(0xffc83c, { emissive: 0x6a4a00 }), luz = [seta([-3.5, 3.2, -0.3], [-2.6, 1, 0.6], mL, 0.05), seta([-3.3, 3.4, -0.3], [-2.0, 1.95, 0.9], mL, 0.05)]; luz.forEach((l) => g.add(l)); luz[1].visible = false;
    // cubos de energia: 100, 10 e 1
    const cubo = new THREE.BoxGeometry(0.13, 0.13, 0.13), mE = mat(0xffd23c, { emissive: 0x7a5600 }), mk = (n, pos) => { const im = new THREE.InstancedMesh(cubo, mE, n), M = new THREE.Matrix4(); for (let i = 0; i < n; i++) { M.setPosition(...pos(i)); im.setMatrixAt(i, M); } g.add(im); return im; };
    const e1 = mk(100, (i) => [-1.9 + (i % 25) * 0.158, -0.02 - Math.floor(i / 25) * 0.158 + 0.0, 1.62 + 0.02]), e2 = mk(10, (i) => [-0.71 + i * 0.158, 1.35, 1.16]), e3 = mk(1, () => [0, 2.75, 0.78]);
    const N = [nome(g, "10.000 kcal", [2.6, 0.5, 1.9], "#8A6700", 0.44), nome(g, "1.000 kcal", [2.2, 1.6, 1.4], "#8A6700", 0.44), nome(g, "100 kcal", [1.5, 3.0, 0.9], "#8A6700", 0.44)];
    const mC = mat(0xff5a3c, { emissive: 0x7a1a08, transparent: true, opacity: 0.85 }), calor = Array.from({ length: 34 }, (_, i) => { const n = i < 18 ? 0 : i < 28 ? 1 : 2, l = [3.1, 2, 1][n]; const m = esfera(0.07, mC, [0, 0, 0], [1, 1, 1], 8); g.add(m); m.userData = { ...m.userData, n, x: (ale(i) - 0.5) * 2 * l, z: 0.6 + ale(i, 3) * 0.4, y: [0.4, 1.8, 3.4][n], f: ale(i, 5) }; return m; }), rC = nome(g, "calor", [2.7, 2.4, 0.6], "#B4300A", 0.5);
    const minerais = Array.from({ length: 18 }, (_, i) => { const m = esfera(0.06, mat(CORES.roxo), [0, 0, 0], [1, 1, 1], 8); g.add(m); return m; }), rM = nome(g, "minerais", [0, -0.55, 1.6], "#3815E8", 0.44);
    // árvore com insetos
    const arv = arvore(mat, { alt: 1.7, copa: 1 }); inv.add(marcar(arv, "capim"), caixa(5, 0.2, 2.4, mat(0x6fbf73), [0, -0.1, 0])); const ins = Array.from({ length: 34 }, (_, i) => { const m = grupo(inv); m.add(esfera(0.05, mat(CORES.laranja), [0, 0, 0], [1.6, 0.8, 0.9], 8), esfera(0.03, mat(0x141414), [0.08, 0, 0], [1, 1, 1], 8)); const a = i * 2.4, y = 1 - (i / 33) * 1.7; const r = Math.sqrt(Math.max(0, 1 - y * y)) * 1.28; m.position.set(Math.cos(a) * r, 1.75 + y * 0.95, Math.sin(a) * r); return m; }); nome(inv, "1 árvore", [-1.6, 0.5, 0.8], "#1C8D70", 0.34); nome(inv, "muitos insetos", [1.7, 2.9, 0.8], "#A65200", 0.34);
    return {
      animar(dt, passo, t) {
        g.visible = passo !== 6; inv.visible = passo === 6; if (passo === 6) { ins.forEach((m, i) => (m.rotation.y = Math.sin(t * 2 + i) * 0.8)); return; }
        luz[0].visible = passo === 1 || passo === 0; const pul = 1 + 0.05 * Math.sin(t * 3); luz[0].scale.setScalar(pul);
        e1.visible = passo === 1 || passo === 2 || passo === 3; e2.visible = (passo === 2 && t > 1.2) || passo === 3; e3.visible = (passo === 2 && t > 2.4) || passo === 3;
        if (passo === 1) e1.count = Math.max(1, Math.min(100, Math.floor(t * 40))); else e1.count = 100;
        N[0].visible = e1.visible && (passo !== 1 || t > 2.4); N[1].visible = e2.visible; N[2].visible = e3.visible;
        calor.forEach((m) => { const u = m.userData, f = (u.f + t * 0.35) % 1; m.visible = passo === 3; m.position.set(u.x + 0.08 * Math.sin(t * 3 + u.f * 9), u.y + f * 1.1, u.z); m.scale.setScalar(1 - f * 0.7); }); rC.visible = passo === 3;
        minerais.forEach((m, i) => { const f = (i / 18 + t * 0.12) % 1; m.visible = passo === 4; m.position.set(-2.8 + f * 5.6, 0.18 - 0.55 * Math.sin(f * Math.PI), 1.5); }); rM.visible = passo === 4; fungos.forEach((c, i) => c.scale.setScalar(1.4 * (passo === 4 ? 1.35 + 0.1 * Math.sin(t * 3 + i) : 1)));
        // cascata trófica
        const c1 = passo === 5 ? suave(limitar(t / 1.2)) : 0, c2 = passo === 5 ? suave(limitar((t - 1.4) / 1.6)) : 0, c3 = passo === 5 ? suave(limitar((t - 3) / 2)) : 0, c4 = passo === 5 ? suave(limitar((t - 5.6) / 2)) : 0;
        jag.visible = c1 < 0.98; jag.scale.setScalar(Math.max(0.01, 1 - c1)); extra.forEach((p, i) => { p.visible = c2 > 0.02 && (c4 < 0.9 || i < 1); p.scale.setScalar(0.62 * Math.max(0.01, c2) * (i < 1 ? 1 : Math.max(0.01, 1 - c4))); }); cap.forEach((c, i) => { const s = i % 4 ? Math.max(0.08, 1 - c3) : 1; c.scale.set(1, s, 1); });
        preas.forEach((p, i) => (p.position.y = 1.49 + Math.max(0, Math.sin(t * 2.4 + i * 1.7) - 0.8) * 0.2));
      },
    };
  },
});
