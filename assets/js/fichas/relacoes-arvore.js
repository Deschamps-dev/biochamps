// Ficha interativa: relações ecológicas em uma árvore
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, cilindro, caixa, grupo, nome, tubinho, tuboVar, curva, ale } from "./formas.js";
import { capim, ave } from "./natureza.js";

const PARTES = {
  arvore: { nome: "Árvore", texto: "É alimento, abrigo e suporte para muitas espécies." },
  abelha: { nome: "Abelha", texto: "Busca néctar e pólen e leva o pólen de uma flor a outra." },
  bromelia: { nome: "Bromélia", texto: "Epífita: usa o tronco como apoio, faz fotossíntese e não retira seiva." },
  cipo: { nome: "Cipó-chumbo", texto: "Parasita amarelado, quase sem clorofila. Retira seiva elaborada da planta hospedeira." },
  joaninha: { nome: "Joaninha", texto: "Predadora de pulgões. É usada no controle biológico." },
  pulgao: { nome: "Pulgões", texto: "Sugam a seiva da planta e eliminam um líquido açucarado." },
  formiga: { nome: "Formigas", texto: "Vivem em sociedade. Bebem o líquido açucarado dos pulgões e os defendem." },
  passaro: { nome: "Aves", texto: "Duas aves da mesma espécie disputam o mesmo galho." },
};
const V = { cam: [0, 2.5, 8.2], olhar: [0, 2.1, 0] };
const PASSOS = [
  { titulo: "Uma árvore cheia de relações", texto: "Toque nos seres vivos. Os insetos estão muito ampliados. Depois, descubra quem ganha e quem perde.", ...V },
  { titulo: "1. Mutualismo: + / +", texto: "A abelha recebe néctar e pólen. A planta tem suas flores polinizadas. As duas ganham.", cam: [2.4, 3.5, 5], olhar: [1.5, 3, 0.3] },
  { titulo: "2. Epifitismo: + / 0", texto: "A bromélia ganha altura e luz. A árvore não é prejudicada. É um tipo de inquilinismo, e não de parasitismo.", cam: [-0.6, 1.9, 4.2], olhar: [0, 1.35, 0.3] },
  { titulo: "3. Parasitismo: + / −", texto: "O cipó-chumbo penetra no ramo e retira seiva elaborada. Ele ganha, e a árvore perde.", cam: [-2.6, 3.3, 5], olhar: [-1.6, 2.6, 0.2] },
  { titulo: "4. Protocooperação: + / +", texto: "As formigas bebem o líquido açucarado dos pulgões e os protegem. Alguns autores usam os termos sinfilia ou esclavagismo.", cam: [2.3, 1.7, 3.7], olhar: [1.65, 1.5, 0.3] },
  { titulo: "5. Predação: + / −", texto: "A joaninha come pulgões. Agricultores aproveitam essa relação no controle biológico.", cam: [2.3, 1.7, 3.7], olhar: [1.65, 1.5, 0.3] },
  { titulo: "6. Competição: − / −", texto: "Duas aves da mesma espécie disputam o mesmo galho. As duas gastam energia. Aqui, a competição é intraespecífica.", cam: [-2.2, 4.3, 5.2], olhar: [-1.3, 3.75, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["abelha", "bromelia", "cipo", "formiga", "pulgao", "joaninha", "passaro"], passos: PASSOS,
  rotuloComecar: "Descobrir as relações ›", girarNoInicio: false, distMin: 2.2, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena), casca = mat(0x8a5a30), verde = mat(0x3aa35a);
    g.add(cilindro(3.2, 3.4, 0.25, mat(0x6fbf73), [0, -0.12, 0], 48)); for (let i = 0; i < 12; i++) { const c = capim(mat); const a = i * 0.9, r = 1.6 + ale(i) * 1.2; c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.add(c); }
    const arv = grupo(g); arv.add(tuboVar([[0, -0.05, 0], [0.03, 1, 0], [-0.03, 2.1, 0], [0, 3.1, 0]], (u) => 0.36 - 0.2 * u, casca, 40, 18));
    const ramos = [[[0, 1.35, 0.05], [0.8, 1.35, 0.3], [1.6, 1.4, 0.35], [2.4, 1.6, 0.3]], [[0, 2.1, 0], [-0.8, 2.4, 0.15], [-1.6, 2.6, 0.2], [-2.3, 2.95, 0.1]], [[0, 2.4, 0], [0.7, 2.8, 0.15], [1.5, 3.05, 0.3]], [[0, 2.9, 0], [-0.7, 3.3, 0], [-1.4, 3.5, 0], [-2.1, 3.55, 0]]]; ramos.forEach((r) => arv.add(tuboVar(r, (u) => 0.13 - 0.07 * u, casca, 30, 12)));
    [[0, 4.1, -0.4, 0.95], [1, 3.75, -0.5, 0.75], [-0.9, 4.45, -0.6, 0.6], [0.1, 3.4, -0.9, 0.8], [2, 3.4, -0.4, 0.5], [2.6, 1.8, 0.1, 0.33], [-2.55, 3.15, 0, 0.35]].forEach(([x, y, z, r]) => arv.add(esfera(r, verde, [x, y, z], [1, 0.8, 1], 20))); marcar(arv, "arvore");
    // flores
    const flor = (x, y, z) => { const f = grupo(g); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; f.add(esfera(0.11, mat(0xffffff), [Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0], [1, 1, 0.35], 12)); } f.add(esfera(0.08, mat(0xffc83c), [0, 0, 0.03], [1, 1, 0.7], 12)); f.position.set(x, y, z); return marcar(f, "arvore"); };
    const fl = [[1.05, 3.05, 0.42], [1.55, 3.4, 0.35], [2.05, 3.15, 0.38]].map((p) => flor(...p));
    const ab = grupo(g); ab.add(esfera(0.12, mat(0xffc83c), [0, 0, 0], [1.4, 1, 1], 16), esfera(0.075, mat(0x3a2a10), [0.19, 0.01, 0], [1, 1, 1], 12)); [-0.06, 0.05].forEach((x) => { const a = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 8, 20), mat(0x3a2a10)); a.rotation.y = Math.PI / 2; a.position.x = x; ab.add(a); }); const asas = [-1, 1].map((s) => { const a = esfera(0.11, mat(0xffffff, { transparent: true, opacity: 0.7 }), [0, 0.13, s * 0.1], [0.7, 0.15, 1.2], 12); ab.add(a); return a; }); marcar(ab, "abelha"); const polen = [0, 1, 2, 3, 4].map((i) => { const p = esfera(0.02, mat(CORES.laranja), [-0.03 + (i % 3) * 0.04, -0.11, (i - 2) * 0.03], [1, 1, 1], 6); ab.add(p); return p; });
    const cAb = curva([[1.05, 3.05, 0.62], [1.2, 3.45, 0.95], [1.55, 3.4, 0.56], [1.8, 3.6, 0.95], [2.05, 3.15, 0.6], [1.6, 2.95, 1.0]], true);
    // bromélia
    const br = grupo(g); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.3 + (i % 4) * 0.05, h = 0.5 - (i % 4) * 0.08; br.add(tuboVar([[0, 0, 0], [Math.cos(a) * r * 0.5, h * 0.8, Math.sin(a) * r * 0.5], [Math.cos(a) * r * 1.25, h * 0.75, Math.sin(a) * r * 1.25]], (u) => 0.045 * (1 - u * 0.9), mat(i % 2 ? 0x2f9a6a : 0x4fbf7a), 12, 6)); } br.add(tubinho([[0, 0, 0], [0, 0.45, 0], [0, 0.62, 0]], 0.03, mat(0xff4f7a), false, 8), esfera(0.09, mat(0xff4f7a), [0, 0.66, 0], [0.8, 1.5, 0.8], 12)); br.position.set(0, 1.15, 0.36); br.rotation.x = 0.35; br.scale.setScalar(1.15); marcar(br, "bromelia");
    // cipó-chumbo
    const cp = grupo(g), mCp = mat(0xf0b030); const c2 = curva(ramos[1]); for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 26; i++) { const u = 0.25 + 0.65 * (i / 26), p = c2.getPointAt(u), a = i * 1.1 + k * 2.1, r = 0.13; pts.push([p.x, p.y + Math.cos(a) * r, p.z + Math.sin(a) * r]); } cp.add(tubinho(pts, 0.022, mCp, false, 130)); } for (let i = 0; i < 6; i++) { const p = c2.getPointAt(0.35 + i * 0.1); cp.add(tubinho([[p.x, p.y - 0.1, p.z + 0.08], [p.x + 0.05, p.y - 0.4, p.z + 0.12], [p.x - 0.04, p.y - 0.65 - ale(i) * 0.3, p.z + 0.1]], 0.02, mCp, false, 14)); } marcar(cp, "cipo"); const seiva = Array.from({ length: 8 }, () => { const s = esfera(0.045, mat(0x3effb6, { emissive: 0x0a6a48 }), [0, 0, 0], [1, 1, 1], 8); g.add(s); return s; });
    // pulgões, formigas e joaninha no ramo baixo
    const c0 = curva(ramos[0]), noRamo = (u, h) => { const p = c0.getPointAt(u); return [p.x, p.y + h, p.z]; };
    const pul = [0.58, 0.64, 0.7, 0.76, 0.82].map((u, i) => { const p = grupo(g); p.add(esfera(0.055, mat(0x9fd64a), [0, 0, 0], [1.35, 1, 1], 12), esfera(0.03, mat(0x7fb82e), [0.075, 0.01, 0], [1, 1, 1], 8)); p.position.set(...noRamo(u, 0.115)); p.position.z += (i % 2) * 0.05; return marcar(p, "pulgao"); }); const gota = pul.map((p) => { const m = esfera(0.028, mat(0xffe9a0, { emissive: 0x5a4600 }), [-0.09, 0.03, 0], [1, 1, 1], 8); p.add(m); return m; });
    const formiga = () => { const f = grupo(g), m = mat(0x7a2e1a); f.add(esfera(0.06, m, [-0.12, 0.05, 0], [1.3, 1, 1], 12), esfera(0.035, m, [0, 0.05, 0], [1.3, 1, 1], 10), esfera(0.045, m, [0.09, 0.06, 0], [1, 1, 1], 10)); [-1, 1].forEach((s) => { [-0.03, 0, 0.03].forEach((x) => f.add(tubinho([[x, 0.05, 0], [x * 2, 0.08, s * 0.05], [x * 3, 0, s * 0.09]], 0.007, m, false, 5))); f.add(tubinho([[0.11, 0.09, s * 0.015], [0.15, 0.14, s * 0.03], [0.2, 0.13, s * 0.04]], 0.006, m, false, 5)); }); return marcar(f, "formiga"); }; const fm = [0, 1, 2].map(formiga);
    const joa = grupo(g); joa.add(esfera(0.12, mat(0xd3222a), [0, 0.05, 0], [1.15, 0.8, 1], 20), esfera(0.06, mat(0x141414), [0.13, 0.05, 0], [1, 0.9, 1.1], 12)); [[-0.02, 0.07], [-0.02, -0.07], [-0.08, 0.04], [-0.08, -0.04], [0.05, 0.05], [0.05, -0.05]].forEach(([x, z]) => joa.add(esfera(0.022, mat(0x141414), [x, 0.138 - Math.abs(z) * 0.25 - Math.abs(x) * 0.12, z], [1, 0.6, 1], 8))); marcar(joa, "joaninha");
    const av = [0, 1].map((i) => { const a = ave(mat, 0x3a7fd0, 0xffa928); a.rotation.y = i ? Math.PI : 0; return marcar(grupo(g, a), "passaro"); });
    const S = [[1, "abelha +", [1.1, 4.0, 1], "#8A6700"], [1, "planta +", [2.4, 2.65, 0.8], "#1C8D70"], [2, "bromélia +", [0.1, 2.35, 0.8], "#1C8D70"], [2, "árvore 0", [0.15, 0.55, 0.8], "#7A4A20"], [3, "cipó-chumbo +", [-1.9, 3.35, 0.6], "#8A6700"], [3, "árvore −", [-0.75, 1.75, 0.6], "#B4300A"], [4, "formigas +", [1.3, 2.0, 0.6], "#7A2E1A"], [4, "pulgões +", [2.05, 1.12, 0.6], "#3F7A14"], [5, "joaninha +", [1.3, 2.0, 0.6], "#B0202A"], [5, "pulgão −", [2.05, 1.12, 0.6], "#3F7A14"], [6, "−", [-2.0, 4.35, 0.3], "#B4300A"], [6, "−", [-0.75, 4.25, 0.3], "#B4300A"]].map(([k, x, p, c]) => [k, nome(g, x, p, c, k === 2 || k > 3 && k < 6 ? 0.22 : 0.27)]);
    const v = new THREE.Vector3(), v2 = new THREE.Vector3();
    return {
      animar(dt, passo, t) {
        const T = performance.now() / 1000; const u = (T * 0.07) % 1; cAb.getPointAt(u, v); cAb.getPointAt((u + 0.01) % 1, v2); ab.position.copy(v); ab.rotation.y = Math.atan2(-(v2.z - v.z), v2.x - v.x); asas.forEach((a, i) => (a.rotation.x = (i ? 1 : -1) * 0.5 * Math.sin(T * 40))); fl.forEach((f, i) => (f.rotation.z = 0.08 * Math.sin(T + i)));
        seiva.forEach((s, i) => { const f = (i / 8 + t * 0.15) % 1; s.visible = passo === 3; if (f < 0.6) { c2.getPointAt(f / 0.6 * 0.6, v); s.position.set(v.x, v.y + 0.02, v.z + 0.14); } else { const q = (f - 0.6) / 0.4; c2.getPointAt(0.6, v); s.position.set(v.x, v.y - q * 0.7, v.z + 0.16); } });
        const come = passo === 5; fm.forEach((f, i) => { const w = 0.6 + 0.25 * (0.5 + 0.5 * Math.sin(T * 0.6 + i * 2.1)); f.visible = !come; const p = c0.getPointAt(w - 0.16 * (i === 2 ? 1 : 0), v); f.position.set(p.x, p.y + 0.09, p.z + 0.1 - i * 0.09); f.rotation.y = Math.cos(T * 0.6 + i * 2.1) > 0 ? 0 : Math.PI; });
        gota.forEach((q, i) => { q.visible = passo === 4 || passo === 0; q.scale.setScalar(0.4 + 0.9 * ((T * 0.5 + i * 0.3) % 1)); });
        const a = come ? 0.45 + 0.4 * suave(limitar(t / 7)) : 0.33; const pj = c0.getPointAt(a, v); joa.position.set(pj.x, pj.y + 0.1, pj.z); pul.forEach((p, i) => (p.visible = !come || a < 0.56 + i * 0.06));
        joa.visible = passo !== 4; const luta = passo === 6 ? 1 : 0; av.forEach((x, i) => { const s = i ? 1 : -1; x.position.set(-1.35 + s * (0.52 - luta * 0.12 * (0.5 + 0.5 * Math.sin(t * 5))), (i ? 3.42 : 3.56) + luta * 0.06 * Math.abs(Math.sin(t * 5 + i)), 0); });
        S.forEach(([k, r]) => (r.visible = passo === k && t > 0.6));
      },
    };
  },
});
