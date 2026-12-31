// Ficha interativa: eutrofização de uma lagoa
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, caixa, cilindro, grupo, nome, tubinho, curva, fila, ale, painel } from "./formas.js";
import { capim, solBola, peixe, casa, seta, arvore } from "./natureza.js";

const PARTES = {
  esgoto: { nome: "Casa sem esgoto tratado", curto: "Esgoto", texto: "Lança na lagoa matéria orgânica, nitrogênio e fósforo." },
  lavoura: { nome: "Lavoura adubada", curto: "Lavoura", texto: "A chuva leva parte do adubo, rico em nitrogênio e fósforo, para a água." },
  alga: { nome: "Algas e cianobactérias", curto: "Algas", texto: "Com nutrientes sobrando, multiplicam-se e cobrem a superfície. Algumas cianobactérias liberam toxinas." },
  planta: { nome: "Plantas do fundo", texto: "Precisam de luz. Produzem oxigênio dentro da água." },
  peixe: { nome: "Peixes", texto: "Respiram o oxigênio dissolvido na água." },
  bacteria: { nome: "Bactérias decompositoras", curto: "Bactérias", texto: "As aeróbicas gastam oxigênio ao decompor os restos. Estão muito ampliadas aqui." },
  sol: { nome: "Luz do Sol", texto: "Atravessa a água limpa e chega ao fundo." },
};
const V = { cam: [0, 2.4, 9.6], olhar: [0, 0, 0] };
const PASSOS = [
  { titulo: "Uma lagoa saudável", texto: "Água clara, luz no fundo e bastante oxigênio. Toque nas partes. O painel mostra o oxigênio dissolvido, em escala ilustrativa.", ...V },
  { titulo: "1. Chegam os nutrientes", texto: "Esgoto e adubo levam nitrogênio e fósforo para a água.", ...V },
  { titulo: "2. Explosão de algas", texto: "Com tanto nutriente, algas e cianobactérias se multiplicam e formam um tapete verde.", ...V },
  { titulo: "3. O fundo fica no escuro", texto: "A luz não atravessa o tapete. As plantas do fundo param de fazer fotossíntese e morrem.", ...V },
  { titulo: "4. A decomposição gasta o oxigênio", texto: "Há muitos restos de algas e plantas. As bactérias aeróbicas se multiplicam e consomem o O₂ da água.", ...V },
  { titulo: "5. Os peixes morrem", texto: "Sem oxigênio, os peixes não respiram. Bactérias anaeróbicas passam a dominar e liberam gases de mau cheiro.", ...V },
  { titulo: "6. Como recuperar?", texto: "Tratar o esgoto, usar menos adubo e manter a mata na margem. Sem novos nutrientes, a lagoa pode se recuperar aos poucos.", ...V },
];
iniciarFicha({
  partes: PARTES, chips: ["sol", "peixe", "planta", "alga", "bacteria", "esgoto", "lavoura"], passos: PASSOS,
  rotuloComecar: "Ver o que acontece ›", girarNoInicio: false, distMin: 4, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena); g.add(caixa(8.4, 0.4, 3.6, mat(0x8a6a48), [0, -2.3, 0])); [-1, 1].forEach((s) => g.add(caixa(1.9, 2.1, 3.6, mat(0xa8835a), [s * 3.25, -1.05, 0]), caixa(1.92, 0.12, 3.62, mat(0x6fbf73), [s * 3.25, 0.05, 0])));
    const mA = mat(0x3a9fe0, { transparent: true, opacity: 0.3, depthWrite: false }); g.add(caixa(4.6, 1.95, 3.56, mA, [0, -1.12, 0])); const sol = solBola(0.45); sol.position.set(1.2, 3, -1.2); g.add(marcar(sol, "sol"));
    const cs = casa(mat); cs.scale.setScalar(0.82); cs.position.set(-3.45, 0.11, -0.5); g.add(marcar(cs, "esgoto"), marcar(tubinho([[-2.9, 0.18, 0.5], [-2.5, 0.18, 0.7], [-2.2, 0.1, 0.7], [-2.1, -0.05, 0.7]], 0.1, mat(0x7a7f8c), false, 20), "esgoto")); const lav = grupo(g); for (let i = 0; i < 15; i++) { const c = capim(mat, 6, 0x8fb83a, 0.55); c.position.set(2.65 + (i % 3) * 0.55, 0.1, -1.4 + Math.floor(i / 3) * 0.55); lav.add(c); } marcar(lav, "lavoura");
    const pl = Array.from({ length: 10 }, (_, i) => { const x = -1.8 + i * 0.4, z = -1 + ale(i) * 2, p = tubinho([[0, 0, 0], [0.09, 0.45, 0], [-0.06, 0.9 + ale(i, 3) * 0.3, 0]], 0.05, mat(0x2f9a45), false, 14); p.position.set(x, -2.1, z); g.add(marcar(p, "planta")); return p; });
    const pe = [0, 1, 2, 3].map((i) => { const p = peixe(mat, [0xe07a00, 0x7d8fb3, 0xe07a00, 0xc2562e][i], 0.95); g.add(marcar(p, "peixe")); return p; });
    const al = Array.from({ length: 150 }, (_, i) => { const m = esfera(0.09 + ale(i, 9) * 0.06, mat(i % 3 ? 0x4fae2a : 0x2f8a45), [-2.2 + ale(i) * 4.4, -0.17 - ale(i, 3) * 0.1, -1.7 + ale(i, 5) * 3.4], [1.2, 0.5, 1.2], 8); g.add(marcar(m, "alga")); return m; });
    const ba = Array.from({ length: 34 }, (_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.1, 4, 8), mat(i % 2 ? 0xff7a8a : 0xb05ad0)); m.position.set(-2 + ale(i) * 4, -1.95 + ale(i, 3) * 0.6, -1.4 + ale(i, 5) * 3); m.rotation.set(i, i * 2, i); g.add(marcar(m, "bacteria")); return m; });
    const o2 = Array.from({ length: 40 }, (_, i) => { const m = esfera(0.045, mat(0xd8f0ff, { transparent: true, opacity: 0.9 }), [0, 0, 0], [1, 1, 1], 8); m.userData.b = [-2 + ale(i, 2) * 4, -0.4 - ale(i, 4) * 1.5, -1.3 + ale(i, 6) * 2.8]; g.add(m); return m; });
    const nut = [[[-2.1, -0.05, 0.7], [-1.7, -0.5, 0.8], [-0.8, -0.8, 0.9], [0.2, -0.8, 0.6]], [[3.2, 0.2, 0.8], [2.3, 0.2, 1], [1.9, -0.4, 1], [0.8, -0.7, 0.8]]].map((c, k) => fila(g, 13, curva(c), (i) => esfera(0.055, mat((i + k) % 2 ? CORES.laranja : CORES.roxo), [0, 0, 0], [1, 1, 1], 8), { vel: 0.13, espalhar: 0.25 }));
    const gas = fila(g, 9, curva([[0.4, -1.9, 0.9], [0.3, -0.5, 1], [0.5, 0.8, 1], [0.2, 1.8, 0.8]]), () => esfera(0.09, mat(0xa8a83c, { transparent: true, opacity: 0.6 }), [0, 0, 0], [1, 1, 1], 10), { vel: 0.12, espalhar: 0.8 });
    const mR = mat(0xffc83c, { emissive: 0x5a4200 }), fundo = [-0.8, 0.3, 1.3].map((x) => { const s = seta([x + 0.25, 2.1, 0.4], [x, -1.5, 0.4], mR, 0.03); g.add(s); return s; }), raso = [-0.8, 0.3, 1.3].map((x) => { const s = seta([x + 0.25, 2.1, 0.4], [x, 0.0, 0.4], mR, 0.03); g.add(s); return s; });
    const ete = grupo(g); ete.add(cilindro(0.34, 0.34, 0.35, mat(CORES.menta), [-2.62, 0.28, 0.72], 28), cilindro(0.28, 0.28, 0.04, mat(0x2c9be6), [-2.62, 0.46, 0.72], 28)); const mata = grupo(g); [[2.5, -1.1], [2.5, 0], [2.5, 1.1]].forEach(([x, z]) => { const a = arvore(mat, { alt: 0.95, copa: 0.42 }); a.position.set(x, 0.1, z); mata.add(a); });
    const P = painel(g, [-0.2, 1.35, 1.4], "#1F6FB0", 0.42); const L = [[1, "nitrogênio e fósforo", [0, 0.55, 1.8], "#A65200"], [2, "tapete de algas", [0, 0.45, 1.8], "#3F7A14"], [3, "sem luz", [0.2, -1.0, 1.9], "#141414"], [4, "bactérias aeróbicas", [0, -1.35, 1.9], "#8A3AA0"], [5, "mau cheiro", [1.6, 0.9, 1.4], "#6E6E14"], [6, "esgoto tratado", [-2.5, 1.0, 1.5], "#1C8D70"], [6, "mata na margem", [2.6, 1.85, 1.2], "#1C8D70"]].map(([p, x, q, c]) => [p, nome(g, x, q, c, 0.32)]);
    const cLimpa = new THREE.Color(0x3a9fe0), cVerde = new THREE.Color(0x4f8a3a), cEsc = new THREE.Color(0x4a4a22), vivo = new THREE.Color(0x2f9a45), morto = new THREE.Color(0x7a5a30);
    return {
      animar(dt, passo, t) {
        const T = performance.now() / 1000, f = (d = 0, l = 3) => suave(limitar((t - d) / l)); const rec = passo === 6 ? f(1, 7) : 0;
        const A = [0.02, 0.05, 0.05 + 0.95 * f(0, 4), 1, 1, 0.9, 0.9 * (1 - rec) + 0.02][passo], O = [100, 100, 95 - 10 * f(), 85 - 30 * f(1, 4), 55 - 47 * f(0, 5), 8 - 6 * f(), 2 + 78 * rec][passo], M = [0, 0, 0, f(1, 3), 1, 1, 1 - rec][passo], B = [0.1, 0.1, 0.12, 0.2, 0.2 + 0.8 * f(0, 3), 1, 1 - 0.85 * rec][passo];
        al.forEach((m, i) => { m.visible = i / 150 < A; m.position.y += Math.sin(T * 1.5 + i) * 0.0004; }); ba.forEach((m, i) => { m.visible = i / 34 < B; m.rotation.z += dt * 0.6; }); o2.forEach((m, i) => { m.visible = i / 40 < O / 100; const b = m.userData.b; m.position.set(b[0], b[1] + 0.12 * Math.sin(T * 0.8 + i), b[2]); });
        mA.color.copy(cLimpa).lerp(cVerde, limitar(A)).lerp(cEsc, passo === 5 ? f() * 0.7 : passo === 6 ? 0.7 * (1 - rec) : 0); mA.opacity = 0.3 + 0.28 * A;
        pl.forEach((p, i) => { p.material.color.copy(vivo).lerp(morto, M); p.rotation.z = (i % 2 ? 1 : -1) * 1.25 * M + 0.06 * Math.sin(T + i) * (1 - M); });
        const D = passo === 5 ? f(0, 3) : passo === 6 ? 1 : 0; pe.forEach((p, i) => { const a = T * 0.3 + i * 1.57, vivos = passo === 6 && rec > 0.7; p.visible = passo !== 6 || vivos; const d = vivos ? 0 : D; p.position.set(Math.cos(a) * 1.4 * (1 - d) + (-1.4 + i * 0.95) * d, (-1.0 + 0.3 * Math.sin(T * 0.6 + i * 2)) * (1 - d) - 0.05 * d, Math.sin(a) * 0.9 * (1 - d) + (0.9 - (i % 2) * 0.7) * d); p.rotation.set(Math.PI * d * 0.85, (-a - Math.PI / 2) * (1 - d), 0); p.userData.cauda.rotation.y = 0.4 * Math.sin(T * 6 + i) * (1 - d); });
        nut.forEach((n) => n.andar(T, passo === 1 || passo === 2)); gas.andar(T, passo === 5); const clara = passo < 2 || (passo === 6 && rec > 0.7); fundo.forEach((s) => (s.visible = clara)); raso.forEach((s) => (s.visible = !clara)); ete.visible = mata.visible = passo === 6; ete.scale.setScalar(1); mata.children.forEach((a) => a.scale.setScalar(Math.max(0.01, passo === 6 ? f(0, 2) : 1)));
        P.texto("oxigênio: " + Math.round(O / 5) * 5 + "%"); L.forEach(([p, r]) => (r.visible = p === passo && t > 0.4));
      },
    };
  },
});
