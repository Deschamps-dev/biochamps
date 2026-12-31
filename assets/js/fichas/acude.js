// Ficha interativa: um açude como ecossistema
import { iniciarFicha, CORES } from "./palco.js";
import { esfera, caixa, grupo, nome, tubinho, curva, fila, ale } from "./formas.js";
import { arvore, capim, solBola, peixe, ave, seta } from "./natureza.js";

const PARTES = {
  luz: { nome: "Luz do Sol", texto: "Fator abiótico. É a fonte de energia da fotossíntese e aquece a água." },
  agua: { nome: "Água", texto: "Fator abiótico. Temperatura, sais e oxigênio dissolvido definem quem consegue viver aqui." },
  solo: { nome: "Lama do fundo", curto: "Fundo", texto: "Reúne minerais (abióticos), restos de seres vivos e muitas bactérias decompositoras." },
  algas: { nome: "Fitoplâncton", texto: "Algas e cianobactérias microscópicas, muito ampliadas aqui. São os produtores da água." },
  tilapia: { nome: "Tilápias", texto: "Todas as tilápias deste açude formam uma população. A espécie é africana e foi trazida para criação." },
  cascudo: { nome: "Cascudo", texto: "Peixe de fundo. Raspa algas e restos com a boca em forma de ventosa." },
  garca: { nome: "Garça", texto: "Ave que pesca na parte rasa. É consumidora e faz parte da comunidade." },
  planta: { nome: "Plantas da margem", curto: "Plantas", texto: "Seguram o barranco, dão sombra e abrigo e mudam o clima local." },
};
const V = { cam: [0, 2.7, 9.4], olhar: [0, 0.1, 0] };
const PASSOS = [
  { titulo: "Um açude do Agreste", texto: "Este açude é um ecossistema. Toque nas partes para descobrir o papel de cada uma. Os seres microscópicos estão ampliados.", ...V },
  { titulo: "1. Fatores abióticos", texto: "Luz, água, temperatura, minerais e gases não têm vida, mas decidem quem consegue viver aqui.", ...V },
  { titulo: "2. População", texto: "As tilápias são da mesma espécie e vivem no mesmo lugar ao mesmo tempo. Juntas, formam uma população.", cam: [0.4, 0.6, 6.4], olhar: [0.4, -0.7, 0] },
  { titulo: "3. Comunidade", texto: "Tilápias, cascudos, garça, plantas, algas e bactérias: todas as populações juntas formam a comunidade. Só entram seres vivos.", ...V },
  { titulo: "4. Ecossistema", texto: "Comunidade e fatores abióticos, em troca constante. A planta usa luz e minerais, solta oxigênio e faz sombra.", ...V },
  { titulo: "5. Habitat e nicho", texto: "O açude é o habitat dos dois peixes. A tilápia come algas no meio da água; o cascudo raspa o fundo. São nichos diferentes, com pouca competição.", cam: [0.6, -0.1, 5.6], olhar: [0.6, -0.9, 0] },
  { titulo: "6. A margem é um ecótono", texto: "Na faixa entre a água e a terra vivem espécies dos dois ambientes. É uma zona de transição.", cam: [-3.4, 2, 5.4], olhar: [-2, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["luz", "agua", "solo", "algas", "tilapia", "cascudo", "garca", "planta"], passos: PASSOS, envolventes: ["agua"],
  rotuloComecar: "Explorar o ecossistema ›", girarNoInicio: false, distMin: 3, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena);
    // terra em degrau à esquerda, fundo e água
    g.add(marcar(caixa(8.4, 0.5, 4, mat(0x8a6a48), [0, -2.05, 0]), "solo"), caixa(2, 1.9, 4, mat(0xa8835a), [-3.2, -0.85, 0]), caixa(2.02, 0.14, 4.02, mat(0x6fbf73), [-3.2, 0.13, 0]));
    const ramp = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 3.98, 3), mat(0x9a7850)); ramp.rotation.x = Math.PI / 2; ramp.rotation.y = Math.PI / 6; ramp.scale.set(0.9, 1, 0.8); ramp.position.set(-2.15, -1.3, 0); g.add(ramp);
    const agua = caixa(6.4, 1.75, 3.96, mat(0x3a9fe0, { transparent: true, opacity: 0.3, depthWrite: false }), [1, -0.92, 0]); g.add(marcar(agua, "agua"));
    const sol = solBola(0.5); sol.position.set(3.4, 2.7, -1.5); g.add(marcar(sol, "luz"));
    const plantas = grupo(g); const a = arvore(mat, { alt: 1.5, copa: 0.75 }); a.position.set(-3.4, 0.2, -0.8); plantas.add(a);
    for (let i = 0; i < 9; i++) { const c = capim(mat, 7, 0x3f9a46, 0.55); c.position.set(-2.5 + ale(i) * 0.5, 0.15, -1.7 + i * 0.42); plantas.add(c); }
    for (let i = 0; i < 7; i++) { const x = -1.3 + ale(i, 5) * 1.1, z = -1.6 + i * 0.5; plantas.add(tubinho([[x, -1.75, z], [x + 0.08, -1.1, z], [x - 0.05, -0.35 + ale(i, 7) * 0.3, z]], 0.04, mat(0x2f8a45), false, 12)); }
    marcar(plantas, "planta");
    const garca = ave(mat, 0xffffff, 0xffc83c, { pernas: 0.5, pescoco: 0.35 }); garca.position.set(-2.45, 0.2, 0.7); g.add(marcar(garca, "garca"));
    const til = [0, 1, 2, 3, 4].map((i) => { const p = peixe(mat, 0x7d8fb3, 1.15); g.add(marcar(p, "tilapia")); return p; });
    const cas = [0, 1].map((i) => { const p = peixe(mat, 0x6b4a2a, 1.05); p.scale.y = 0.65; p.position.set(0.4 + i * 1.9, -1.68, 0.7 - i * 0.9); g.add(marcar(p, "cascudo")); return p; });
    const algas = Array.from({ length: 46 }, (_, i) => { const m = esfera(0.045 + ale(i, 9) * 0.03, mat(i % 3 ? 0x3fbf5a : 0x1c8d70), [-1.8 + ale(i) * 5.8, -0.15 - ale(i, 3) * 0.6, -1.7 + ale(i, 5) * 3.4], [1, 1, 1], 10); g.add(marcar(m, "algas")); return m; });
    const raios = [[2.6, 1.9], [1.6, 1.7], [0.6, 1.9]].map(([x, y]) => { const s = seta([3.2 - (2.6 - x) * 0.4, 2.3, -1.2], [x, 0.15, 0.2], mat(0xffc83c, { emissive: 0x553c00 }), 0.03); g.add(marcar(s, "luz")); return s; });
    const min = fila(g, 12, curva([[1, -1.8, 0.4], [0, -1.6, 0.9], [-1, -1.6, 0.6], [-1.4, -1.1, 0.2]]), () => esfera(0.045, mat(CORES.laranja), [0, 0, 0], [1, 1, 1], 8), { vel: 0.12, espalhar: 0.3 });
    const oxi = fila(g, 10, curva([[-0.9, -0.7, 0.8], [0, -0.5, 1], [1.2, -0.7, 0.8]]), () => esfera(0.05, mat(0xbfe6ff, { transparent: true, opacity: 0.85 }), [0, 0, 0], [1, 1, 1], 10), { vel: 0.13, espalhar: 0.25 });
    const R = { 1: [["luz", [2.1, 1.7, 0.5], "#8A6700"], ["água e temperatura", [2.6, -0.5, 2], "#1F6FB0"], ["minerais", [0.6, -1.65, 2], "#A65200"], ["oxigênio e outros gases", [-0.6, 1.1, 1.2], "#55555F"]], 2: [["população de tilápias", [0.8, 0.25, 1.4], "#3815E8"]], 3: [["comunidade: só seres vivos", [0.4, 1.3, 1.2], "#1C8D70"]], 4: [["luz", [2.1, 1.7, 0.5], "#8A6700"], ["minerais", [0.4, -1.75, 2], "#A65200"], ["oxigênio", [0.8, -0.2, 2], "#1F6FB0"]], 5: [["tilápia: algas", [0.9, 0.0, 1.6], "#3815E8"], ["cascudo: fundo", [1.4, -1.3, 1.8], "#7A4A20"]], 6: [["terra", [-3.5, 0.75, 1.9], "#1C8D70"], ["ecótono", [-2.1, 1.3, 1.6], "#3815E8"], ["água", [-0.4, 0.3, 1.9], "#1F6FB0"]] };
    const rot = Object.entries(R).map(([k, l]) => [Number(k), l.map(([x, p, c]) => nome(g, x, p, c, k === "5" ? 0.26 : k === "6" ? 0.32 : 0.42))]);
    return {
      animar(dt, passo, t) {
        const T = performance.now() / 1000;
        til.forEach((p, i) => { const a1 = T * 0.25 + i * 1.26; p.position.set(1.2 + Math.cos(a1) * 1.7, -0.75 + 0.22 * Math.sin(T * 0.7 + i * 2), Math.sin(a1) * 1.1); p.rotation.y = -a1 - Math.PI / 2; p.userData.cauda.rotation.y = 0.4 * Math.sin(T * 6 + i); });
        cas.forEach((p, i) => { p.position.x = 0.4 + i * 1.9 + 0.25 * Math.sin(T * 0.4 + i); });
        algas.forEach((m, i) => { m.position.y += Math.sin(T + i) * 0.0008; m.visible = passo !== 2; });
        garca.rotation.z = 0.05 * Math.sin(T * 0.8);
        raios.forEach((r) => (r.visible = passo === 1 || passo === 4)); min.andar(T, passo === 1 || passo === 4); oxi.andar(T, passo === 4);
        plantas.visible = garca.visible = passo !== 2; sol.visible = passo !== 3; cas.forEach((c) => (c.visible = passo !== 2));
        rot.forEach(([k, l]) => l.forEach((r, i) => (r.visible = passo === k && t > 0.3 + i * 0.5)));
      },
    };
  },
});
