// Ficha interativa: néfron, filtração, reabsorção, secreção e ADH
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, tubinho, curva, fila, grupo, nome, ale } from "./formas.js";

const PARTES = {
  glomerulo: { nome: "Glomérulo", texto: "Novelo de capilares. A pressão do sangue empurra água e moléculas pequenas para fora." },
  capsula: { nome: "Cápsula renal", curto: "Cápsula", texto: "Também chamada de cápsula de Bowman. Envolve o glomérulo e recolhe o filtrado." },
  proximal: { nome: "Túbulo contorcido proximal", curto: "Túbulo proximal", texto: "Reabsorve a maior parte da água e dos sais e, em pessoas saudáveis, toda a glicose e os aminoácidos." },
  alca: { nome: "Alça néfrica", texto: "Ou alça de Henle. Mergulha na medula do rim e ajuda a concentrar a urina." },
  distal: { nome: "Túbulo contorcido distal", curto: "Túbulo distal", texto: "Faz o ajuste fino de sais e a secreção de substâncias." },
  coletor: { nome: "Ducto coletor", texto: "Recebe a urina de vários néfrons. O ADH controla quanta água volta ao sangue aqui." },
  capilar: { nome: "Capilares peritubulares", curto: "Capilares", texto: "Recebem de volta a água, a glicose e os sais reabsorvidos." },
  arteriola: { nome: "Arteríolas", texto: "A aferente leva sangue ao glomérulo, e a eferente o retira." },
};
const PASSOS = [
  { titulo: "Um néfron inteiro", texto: "Cada rim tem cerca de 1 milhão de néfrons como este. Toque nas partes para conhecer cada trecho.", cam: [0.2, 0.2, 9.4], olhar: [0.2, -0.3, 0] },
  { titulo: "1. Filtração", texto: "No glomérulo, passam para a cápsula água, glicose, sais e ureia. Células do sangue e proteínas grandes ficam.", cam: [-2.2, 2.4, 6.2], olhar: [-1.9, 1.8, 0] },
  { titulo: "2. Reabsorção", texto: "No túbulo proximal, a glicose (menta) volta toda ao sangue. Boa parte da água (azul) também. A ureia (amarela) segue, em sua maior parte.", cam: [0, 2.2, 6.8], olhar: [-0.1, 1.5, 0] },
  { titulo: "3. Alça néfrica", texto: "No ramo que desce, sai água. No ramo que sobe, saem sais. Assim a medula do rim fica salgada, o que permite concentrar a urina.", cam: [0.1, -1.6, 7.5], olhar: [0.2, -1.4, 0] },
  { titulo: "4. Secreção", texto: "No túbulo distal, substâncias do sangue, como H⁺, potássio e alguns medicamentos, são lançadas no túbulo.", cam: [1.6, 2, 6], olhar: [1.4, 1.5, 0] },
  { titulo: "5. O ADH poupa água", texto: "Com pouca água no corpo, há mais ADH. O ducto coletor fica mais permeável, a água volta ao sangue e a urina sai em pouco volume e mais escura.", cam: [2.6, -0.8, 7.6], olhar: [2.4, -0.9, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["glomerulo", "capsula", "proximal", "alca", "distal", "coletor", "capilar", "arteriola"], passos: PASSOS, envolventes: ["capsula"],
  rotuloComecar: "Formar a urina ›", girarNoInicio: false, distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide, vid = (c, o = 0.5) => mat(c, { transparent: true, opacity: o, side: D, depthWrite: false });
    const G = [-2.2, 1.9, 0];
    // glomérulo
    const pg = Array.from({ length: 90 }, (_, i) => { const a = i / 90 * Math.PI * 2; const r = 0.42 + 0.2 * Math.cos(7 * a); return [G[0] + Math.cos(5 * a) * r, G[1] + Math.sin(3 * a) * 0.55, G[2] + Math.sin(5 * a) * r]; });
    cena.add(marcar(tubinho(pg, 0.085, mat(0xd3222a), true, 300), "glomerulo"));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.98, 40, 28, 0, Math.PI * 2, 0.0, Math.PI), vid(0xf6c667, 0.32)); cap.position.set(...G); cena.add(marcar(cap, "capsula"));
    const mA = mat(0xc22a34); cena.add(marcar(tubinho([[-4.2, 3.1, 0], [-3.3, 2.9, 0], [-2.45, 2.4, 0]], 0.17, mA), "arteriola"));
    const pE = [[-2.0, 2.4, 0], [-1.5, 3.1, 0], [-0.6, 3.15, -0.3]]; cena.add(marcar(tubinho(pE, 0.12, mA), "arteriola"));
    // túbulo
    const pProx = [[-1.25, 1.75, 0], [-0.95, 1.7, 0.1], [-0.7, 2.25, 0.35], [-0.3, 2.3, 0.1], [-0.35, 1.7, -0.25], [0.05, 1.45, 0.05], [0.4, 1.9, 0.35], [0.45, 1.2, 0.2], [0, 0.85, 0], [-0.15, 0.3, 0]];
    const pAl = [[-0.15, 0.3, 0], [-0.15, -1, 0], [-0.12, -2.4, 0], [0.15, -2.95, 0], [0.45, -2.4, 0], [0.5, -1, 0], [0.55, 0.3, 0]];
    const pDis = [[0.55, 0.3, 0], [0.75, 0.95, 0], [1.05, 1.0, 0.25], [1.0, 1.7, 0.3], [1.4, 1.95, 0], [1.55, 1.3, -0.2], [1.9, 1.15, 0.1], [1.95, 1.8, 0.2], [2.35, 1.75, 0], [2.65, 1.5, 0]];
    const pCol = [[2.7, 2.3, 0], [2.7, 1.5, 0], [2.7, 0, 0], [2.7, -1.8, 0], [2.7, -3.2, 0]];
    cena.add(marcar(tuboVar(pProx, () => 0.21, vid(0xf0a53a, 0.55), 140, 18), "proximal"), marcar(tuboVar(pAl, (u) => 0.17 - 0.06 * Math.sin(Math.PI * limitar(u * 1.7)), vid(0x9b7bf0, 0.55), 110, 16), "alca"), marcar(tuboVar(pDis, () => 0.18, vid(0x2fb58d, 0.55), 130, 18), "distal"), marcar(tuboVar(pCol, (u) => 0.24 + 0.05 * u, vid(0xe8c33a, 0.5), 50, 22), "coletor"));
    // capilares em volta
    const mV = mat(0xb04a86, { transparent: true, opacity: 0.85 });
    const pV = [[[-0.6, 3.15, -0.3], [0.1, 2.75, -0.4], [0.7, 2.4, -0.4], [0.75, 1.5, -0.45], [0.2, 0.6, -0.4], [-0.5, 0, -0.25], [-0.55, -1.6, -0.2], [-0.3, -3.0, -0.2], [0.3, -3.35, -0.15], [0.9, -2.6, -0.2], [0.95, -0.8, -0.25], [1.3, 0.5, -0.4], [1.8, 0.7, -0.45], [2.2, 0.4, -0.4], [2.25, -1.4, -0.3], [2.2, -3.4, -0.3]], [[0.7, 2.4, -0.4], [1.3, 2.5, -0.45], [2.2, 2.3, -0.45], [2.35, 1.0, -0.45], [2.2, 0.4, -0.4]], [[0.1, 2.75, -0.4], [-0.8, 2.7, -0.4], [-1.0, 1.9, -0.45], [-0.6, 1.0, -0.4], [-0.5, 0, -0.25]]];
    pV.forEach((p) => cena.add(marcar(tubinho(p, 0.09, mV, false, 160), "capilar")));
    // partículas
    const COR = { agua: 0x2c9be6, glic: CORES.menta, ureia: 0xffd21f, sal: 0xffffff, sec: 0xff3fa0 };
    const b = (k, r = 0.07) => esfera(r, mat(COR[k], { emissive: COR[k], emissiveIntensity: 0.25 }), [0, 0, 0], [1, 1, 1], 12);
    const san = fila(cena, 9, curva([[-4.2, 3.1, 0], [-3.3, 2.9, 0], [-2.45, 2.4, 0], [-2.55, 1.6, 0.35], [-1.85, 1.5, 0.35], [-2.0, 2.4, 0], [-1.5, 3.1, 0], [-0.6, 3.15, -0.3]]), () => esfera(0.12, mat(0xff4040, { emissive: 0x551010 }), [0, 0, 0], [1, 0.5, 1], 14), { vel: 0.09 });
    const filt = Array.from({ length: 44 }, (_, i) => { const m = b(["agua", "agua", "glic", "ureia", "sal"][i % 5]); cena.add(m); return m; });
    const todo = curva([...pProx, ...pAl.slice(1), ...pDis.slice(1), ...pCol.slice(2)]);
    const flux = fila(cena, 60, todo, (i) => b(i % 3 === 0 ? "ureia" : i % 3 === 1 ? "agua" : "sal", 0.05), { vel: 0.03, espalhar: 0.12 });
    const cProx = curva(pProx), cAl = curva(pAl), cDis = curva(pDis);
    const sai = (n, c, k, u0, u1, sent, alvo) => Array.from({ length: n }, (_, i) => { const m = b(typeof k === "function" ? k(i) : k, 0.075); cena.add(m); const p = c.getPointAt(u0 + (u1 - u0) * ale(i, 3)); m.userData = { p, a: alvo(p, i), f: ale(i, 8), sent }; return m; });
    const V = THREE.Vector3;
    const reab = sai(34, cProx, (i) => (i % 2 ? "glic" : "agua"), 0.1, 0.95, 1, (p, i) => new V(p.x + 0.35 * Math.cos(i), p.y + 0.35 * Math.sin(i * 2), -0.5));
    const desce = sai(16, cAl, "agua", 0.05, 0.42, 1, (p) => new V(p.x - 0.75, p.y + 0.1, 0.1)), sobe = sai(16, cAl, "sal", 0.6, 0.98, 1, (p) => new V(p.x + 0.7, p.y + 0.1, 0.1));
    const sec = sai(20, cDis, "sec", 0.15, 0.9, -1, (p, i) => new V(p.x + 0.2 * Math.cos(i), p.y + 0.4 * Math.sin(i), -0.55));
    const adh = sai(26, curva(pCol), "agua", 0.3, 0.95, 1, (p) => new V(p.x - 0.55, p.y + 0.1, -0.1));
    const adhs = Array.from({ length: 12 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), mat(CORES.roxo, { emissive: 0x1a0a66 })); cena.add(m); m.userData = { y: 0.8 - i * 0.32 }; return m; });
    const gotaU = Array.from({ length: 6 }, (_, i) => { const m = esfera(0.12, mat(0xe0a800, { emissive: 0x3a2a00 }), [0, 0, 0], [1, 1.35, 1], 14); cena.add(m); return m; });
    const R = { 1: [nome(cena, "cápsula", [-3.4, 1.0, 0.7], "#8A6700", 0.34), nome(cena, "glomérulo", [-3.55, 1.9, 0.9], "#A3202A", 0.34)], 2: [nome(cena, "glicose volta", [-1.1, 0.75, 0.8], "#1C8D70", 0.34)], 3: [nome(cena, "sai água", [-1.35, -1.5, 0.5], "#2C7BD6", 0.36), nome(cena, "saem sais", [1.7, -1.5, 0.5], "#555555", 0.36)], 4: [nome(cena, "secreção", [1.4, 2.6, 0.5], "#B0206A", 0.36)], 5: [nome(cena, "ADH", [3.6, 0.7, 0.5], "#3815E8", 0.42), nome(cena, "água volta", [1.35, -0.9, 0.7], "#2C7BD6", 0.36), nome(cena, "pouca urina", [3.95, -3.5, 0.5], "#8A6700", 0.36)] };
    const mover = (l, on, t, v = 0.2) => l.forEach((m) => { m.visible = on; if (!on) return; const d = m.userData; let f = (d.f + t * v) % 1; const g = d.sent > 0 ? f : 1 - f; m.position.lerpVectors(d.p, d.a, suave(g)); m.scale.setScalar(Math.min(1, 4 * Math.sin(Math.PI * f)) + 0.01); });
    return {
      animar(dt, passo, t) {
        san.andar(t, passo <= 1); flux.andar(t, true);
        filt.forEach((m, i) => { m.visible = passo === 1; const f = (ale(i, 2) + t * 0.16) % 1, a = ale(i, 3) * 6.28, c = ale(i, 4) * 2 - 1, s = Math.sqrt(1 - c * c); if (f < 0.6) { const r = 0.35 + 0.5 * f / 0.6; m.position.set(G[0] + Math.cos(a) * s * r, G[1] + c * r, G[2] + Math.sin(a) * s * r); } else { const q = suave((f - 0.6) / 0.4), r = 0.85; m.position.set((G[0] + Math.cos(a) * s * r) * (1 - q) - 1.1 * q, (G[1] + c * r) * (1 - q) + 1.72 * q, Math.sin(a) * s * r * (1 - q)); } });
        mover(reab, passo === 2, t); mover(desce, passo === 3, t); mover(sobe, passo === 3, t); mover(sec, passo === 4, t); mover(adh, passo === 5 && t > 2, t, 0.25);
        adhs.forEach((m, i) => { m.visible = passo === 5; const q = suave(limitar(t / 2 - i * 0.06)); m.position.set(3.8 - 0.78 * q, m.userData.y, 0.15); m.rotation.y = t + i; });
        gotaU.forEach((m, i) => { const n = passo === 5 ? 2 : 6; m.visible = i < n; const f = (i / n + t * 0.3) % 1; m.position.set(2.7, -3.25 - f * 0.9, 0); m.scale.setScalar(1 - f * 0.6); });
        for (const k in R) R[k].forEach((r) => (r.visible = passo === Number(k)));
      },
    };
  },
});
