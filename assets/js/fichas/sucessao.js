// Ficha interativa: sucessão ecológica, da rocha à floresta
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, caixa, grupo, nome, tubinho, ale } from "./formas.js";
import { arvore, capim, ave, bicho } from "./natureza.js";

const PARTES = {
  rocha: { nome: "Rocha nua", texto: "Sem solo, com sol forte e pouca água. Poucos seres sobrevivem aqui." },
  liquen: { nome: "Líquens", texto: "Pioneiros. Ajudam a desgastar a rocha e deixam os primeiros restos orgânicos." },
  solo: { nome: "Solo", texto: "Mistura de minerais da rocha com matéria orgânica. Fica mais espesso ao longo da sucessão." },
  ervas: { nome: "Musgos, capins e ervas", curto: "Ervas", texto: "Crescem rápido, seguram a umidade e aumentam a matéria orgânica do solo." },
  arbustos: { nome: "Arbustos", texto: "Fazem sombra e atraem aves, que trazem novas sementes." },
  arvores: { nome: "Árvores", texto: "As de crescimento rápido chegam primeiro. As tardias crescem na sombra delas." },
  animais: { nome: "Animais", texto: "Aumentam em número e variedade conforme surgem alimento e abrigo." },
};
const V = { cam: [0, 3, 10.2], olhar: [0, 1.1, 0] };
const PASSOS = [
  { titulo: "Como nasce uma floresta?", texto: "Uma floresta madura levou muito tempo para se formar. Toque nas partes e depois volte ao começo: a rocha nua.", ...V },
  { titulo: "1. Rocha nua", texto: "Não há solo. Aqui vai começar uma sucessão primária.", ...V },
  { titulo: "2. Comunidade pioneira", texto: "Líquens cobrem a rocha, ajudam a desgastá-la e acumulam matéria orgânica. O solo começa a se formar.", ...V },
  { titulo: "3. Ervas e capins", texto: "Com um pouco de solo, chegam musgos, capins e ervas. A umidade aumenta, e os primeiros animais aparecem.", ...V },
  { titulo: "4. Arbustos e árvores jovens", texto: "A sombra cresce, e o solo fica mais profundo. A comunidade cresce depressa e retira muito CO₂ do ar.", ...V },
  { titulo: "5. Comunidade clímax", texto: "Muita biomassa, muitas espécies e teia complexa. A produção bruta fica próxima da respiração.", ...V },
  { titulo: "6. Fogo: tudo de novo?", texto: "O fogo destruiu a floresta, mas o solo, as raízes e as sementes ficaram. Começa uma sucessão secundária, mais rápida que a primeira.", ...V },
];
// biomassa e diversidade (0 a 1) em cada passo
const NIVEL = [1, 0.02, 0.1, 0.28, 0.58, 1, 0.2], DIV = [1, 0.02, 0.12, 0.35, 0.65, 1, 0.3], SOLO = [1, 0.02, 0.12, 0.35, 0.65, 1, 0.9];
iniciarFicha({
  partes: PARTES, chips: ["rocha", "solo", "liquen", "ervas", "arbustos", "arvores", "animais"], passos: PASSOS,
  rotuloComecar: "Voltar ao começo ›", girarNoInicio: false, distMin: 4, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena); g.add(marcar(caixa(7.6, 0.9, 3.6, mat(0x8d8f9a), [0, -1.05, 0]), "rocha")); const pedras = grupo(g); for (let i = 0; i < 11; i++) { const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3 + ale(i) * 0.3), mat(i % 2 ? 0x9a9ca8 : 0x7f818c)); p.position.set(-3.3 + i * 0.66, -0.55, -1.2 + ale(i, 3) * 2.4); p.rotation.set(i, i * 2, 0); p.scale.y = 0.7; pedras.add(p); } marcar(pedras, "rocha");
    const solo = caixa(7.6, 0.6, 3.6, mat(0x7a5230), [0, 0, 0]), relva = caixa(7.6, 0.08, 3.6, mat(0x6fbf73), [0, 0, 0]); g.add(marcar(solo, "solo"), marcar(relva, "ervas"));
    const topo = () => -0.6 + solo.scale.y * 0.6;
    const liq = grupo(g); for (let i = 0; i < 26; i++) { const k = i % 11; liq.add(esfera(0.13 + ale(i, 2) * 0.09, mat([0x9fd6a0, 0xe0a040, 0xb8d07a][i % 3]), [-3.3 + k * 0.66 + (ale(i, 5) - 0.5) * 0.4, -0.42 + ale(i, 7) * 0.12, -1.2 + ale(k, 3) * 2.4 + (ale(i, 9) - 0.5) * 0.5], [1, 0.3, 1], 10)); } marcar(liq, "liquen");
    const cria = (n, f, p) => { const G = grupo(g), l = Array.from({ length: n }, (_, i) => { const o = f(i); G.add(o); return o; }); marcar(G, p); return { G, l }; };
    const erv = cria(34, (i) => { const c = capim(mat, 6, i % 3 ? 0x4fae4a : 0x8fc04a, 0.42); c.position.set(-3.5 + ale(i) * 7, 0, -1.55 + ale(i, 3) * 3.1); return c; }, "ervas");
    const arb = cria(9, (i) => { const c = new THREE.Group(), m = mat(i % 2 ? 0x2f9a4a : 0x55a83a); [[0, 0.3, 0, 0.3], [0.22, 0.24, 0.05, 0.22], [-0.2, 0.25, -0.05, 0.23]].forEach(([x, y, z, r]) => c.add(esfera(r, m, [x, y, z], [1, 0.9, 1], 14))); c.position.set(-3.2 + i * 0.8, 0, i % 2 ? 1.25 : 0.55 + ale(i) * 0.3); return c; }, "arbustos");
    const cor = [0x2f8a45, 0x3aa35a, 0x4fae4a, 0x1c7a50], arvs = cria(10, (i) => { const a = arvore(mat, { alt: 1.7 + ale(i, 4) * 1.1, copa: 0.65 + ale(i, 6) * 0.25, cor: cor[i % 4] }); a.position.set(-3.2 + (i % 5) * 1.6 + (i > 4 ? 0.5 : 0), 0, i > 4 ? -1.25 : -0.25); a.rotation.y = i; return a; }, "arvores");
    const an = grupo(g), cap = bicho(mat, 0x8a5a30, { e: 0.8, rabo: 0, focinho: 0.12 }); cap.position.set(1.9, 0, 1.45); an.add(cap); const aves = [0, 1, 2].map((i) => { const a = ave(mat, [0xe0a040, 0x3a7fd0, 0xd3222a][i], 0x3a2a10); an.add(a); return a; }); marcar(an, "animais");
    const fogo = Array.from({ length: 16 }, (_, i) => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.8, 10), mat(i % 2 ? 0xff8a1e : 0xffc83c, { emissive: 0xa03a00, transparent: true, opacity: 0.9 })); f.position.set(-3.4 + ale(i) * 6.8, 0, -1.3 + ale(i, 3) * 2.4); g.add(f); return f; });
    // barras de biomassa e diversidade
    const barra = (x, c, t) => { const f = caixa(0.32, 1, 0.32, mat(c, { emissive: 0x101010 }), [x, 0, 1.4]); g.add(f, caixa(0.36, 1.9, 0.36, mat(0xffffff, { transparent: true, opacity: 0.35, depthWrite: false }), [x, 1, 1.4])); nome(g, t, [x * 0.86, -0.42, 1.95], "#" + c.toString(16).padStart(6, "0"), 0.34); return f; }; const b1 = barra(-3.5, 0x1c8d70, "biomassa"), b2 = barra(3.5, 0x3815e8, "diversidade");
    const rp = nome(g, "sucessão primária", [0, 2.4, 1], "#3815E8", 0.42), rs = nome(g, "sucessão secundária", [0, 3.1, 1], "#1C8D70", 0.42), rc = nome(g, "clímax", [0, 4.1, 0.6], "#1C8D70", 0.42);
    let n = 1, d = 1, s = 1, ultimo = 0; const pos = new THREE.Vector3();
    const tam = (x, v) => { x.visible = v > 0.02; x.scale.setScalar(Math.max(0.001, v)); };
    return {
      animar(dt, passo, t) {
        const T = performance.now() / 1000, k = 1 - Math.pow(0.18, dt); let alvo = NIVEL[passo], aD = DIV[passo], aS = SOLO[passo]; if (passo === 6) { const v = t < 3 ? 1 - suave(limitar(t / 2.4)) * 0.97 : 0.03 + 0.5 * suave(limitar((t - 4) / 5)); alvo = v; aD = v; }
        const kk = passo === 6 ? 1 : k; n += (alvo - n) * kk; d += (aD - d) * kk; s += (aS - s) * k;
        solo.scale.y = Math.max(0.01, s); solo.visible = s > 0.06; solo.position.y = -0.6 + solo.scale.y * 0.3; const y = topo(); relva.position.y = y + 0.03; relva.visible = n > 0.2; pedras.visible = s < 0.75; liq.visible = n > 0.05 && s < 0.6; liq.scale.setScalar(1);
        const fase = (a, b) => suave(limitar((n - a) / (b - a)));
        erv.G.position.y = y; erv.l.forEach((c, i) => { const e = fase(0.12 + ale(i, 8) * 0.08, 0.3); c.visible = e > 0.02; c.scale.setScalar(Math.max(0.01, e) * (n > 0.8 ? 0.8 : 1)); });
        arb.G.position.y = y; arb.l.forEach((c, i) => tam(c, fase(0.3 + ale(i, 8) * 0.08, 0.6) * 1.1)); arvs.G.position.y = y; arvs.l.forEach((c, i) => tam(c, i % 2 ? fase(0.4, 0.95) : fase(0.55, 1)));
        an.visible = d > 0.3 && !(passo === 6 && t < 4); cap.visible = d > 0.5; cap.position.y = y; aves.forEach((a, i) => { a.visible = d > 0.3 + i * 0.2; const w = T * 0.5 + i * 2.1; a.position.set(Math.cos(w) * 2.6, y + 1.7 + i * 0.5 + 0.15 * Math.sin(T * 2 + i), Math.sin(w) * 1.2 + 0.6); a.rotation.y = -w - Math.PI / 2; });
        fogo.forEach((f, i) => { f.visible = passo === 6 && t < 2.8; f.position.y = y + 0.35; f.scale.set(1, 0.7 + 0.6 * Math.abs(Math.sin(T * 7 + i)), 1); });
        b1.scale.y = Math.max(0.02, n * 1.9); b1.position.y = 0.05 + b1.scale.y / 2; b2.scale.y = Math.max(0.02, d * 1.9); b2.position.y = 0.05 + b2.scale.y / 2;
        rp.visible = passo >= 1 && passo <= 2; rc.visible = passo === 5 && t > 1.5; rs.visible = passo === 6 && t > 3.5;
      },
    };
  },
});
