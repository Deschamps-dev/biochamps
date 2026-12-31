// Ficha interativa: o tubo digestório, da boca ao intestino grosso
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, tubinho, curva, fila, grupo, nome, ale, cilindro } from "./formas.js";

const PARTES = {
  boca: { nome: "Boca", texto: "Os dentes trituram o alimento, e a amilase salivar começa a digerir o amido." },
  esofago: { nome: "Esôfago", texto: "Leva o alimento ao estômago por ondas de contração, o peristaltismo. Não faz digestão química." },
  estomago: { nome: "Estômago", texto: "Produz ácido clorídrico e pepsina, a enzima que começa a digestão das proteínas." },
  figado: { nome: "Fígado", texto: "Produz a bile, que separa a gordura em gotinhas. A bile não tem enzimas digestivas." },
  vesicula: { nome: "Vesícula biliar", curto: "Vesícula", texto: "Armazena e concentra a bile produzida pelo fígado." },
  pancreas: { nome: "Pâncreas", texto: "Lança no duodeno o suco pancreático, com bicarbonato e enzimas para carboidratos, proteínas e gorduras." },
  delgado: { nome: "Intestino delgado", curto: "Delgado", texto: "Duodeno, jejuno e íleo. É onde a digestão termina e ocorre a maior parte da absorção de nutrientes." },
  grosso: { nome: "Intestino grosso", curto: "Grosso", texto: "Absorve água e sais, abriga a microbiota e forma as fezes." },
  vilo: { nome: "Vilosidade", texto: "Dobra da parede do intestino delgado que aumenta muito a superfície de absorção." },
  capilar: { nome: "Capilares sanguíneos", texto: "Recebem glicose e aminoácidos, que seguem para o fígado." },
  linfa: { nome: "Vaso linfático", texto: "Recebe a maior parte das gorduras absorvidas." },
};
const PASSOS = [
  { titulo: "O tubo digestório inteiro", texto: "Toque nos órgãos ou nos botões. O fígado e o pâncreas são glândulas anexas: ajudam, mas o alimento não passa por dentro deles.", cam: [0, 0.4, 9.6], olhar: [0, 0.2, 0] },
  { titulo: "1. Peristaltismo", texto: "O bolo alimentar desce pelo esôfago porque a parede se contrai atrás dele. Por isso é possível engolir até de cabeça para baixo.", cam: [0.6, 2.6, 6.5], olhar: [0.2, 2.2, 0] },
  { titulo: "2. Suco gástrico", texto: "No estômago, o ácido clorídrico ativa a pepsina, que quebra as proteínas. A mistura pastosa que se forma é o quimo.", cam: [0.9, 1, 5.5], olhar: [0.7, 0.5, 0] },
  { titulo: "3. Bile e suco pancreático", texto: "No duodeno chegam a bile (verde), que separa a gordura em gotinhas, e o suco pancreático (amarelo), que neutraliza o ácido e traz enzimas.", cam: [-0.3, 0.6, 6], olhar: [-0.2, 0.1, 0] },
  { titulo: "4. Absorção nas vilosidades", texto: "Glicose e aminoácidos (bolinhas menta) passam para os capilares. A maior parte das gorduras (laranja) segue pelo vaso linfático.", cam: [0, 1.2, 8], olhar: [0, 0.3, 0] },
  { titulo: "5. Intestino grosso", texto: "Aqui a água volta ao corpo (gotas azuis), e o que não foi absorvido forma as fezes.", cam: [0, -1.2, 7.5], olhar: [0, -1.5, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["boca", "esofago", "estomago", "figado", "vesicula", "pancreas", "delgado", "grosso"], passos: PASSOS,
  rotuloComecar: "Seguir o alimento ›", girarNoInicio: false, distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide, corpo = grupo(cena), vilos = grupo(cena);
    const vidro = (c, o = 0.55) => mat(c, { transparent: true, opacity: o, side: D, depthWrite: false });
    // silhueta
    const sil = mat(0xb9b2f5, { transparent: true, opacity: 0.13, depthWrite: false });
    corpo.add(esfera(1.05, sil, [0, 4.1, -0.3], [0.85, 1.05, 0.9]), tuboVar([[0, 3.2, -0.4], [0, 2.2, -0.4], [0, 0, -0.4], [0, -3.4, -0.4]], (u) => 0.55 + 1.75 * suave(limitar(u * 5)) - 0.25 * Math.sin(Math.PI * limitar((u - 0.3) / 0.6)), sil, 40, 30));
    // boca
    const boca = grupo(corpo), denteM = mat(0xffffff);
    boca.add(esfera(0.42, mat(0xc84a5a), [0, 3.75, 0.45], [1.1, 0.55, 0.6]), esfera(0.26, mat(0xf0828c), [0, 3.64, 0.62], [1.1, 0.4, 0.8]));
    const denteS = [], denteI = [];
    for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; [0.12, -0.14].forEach((y, k) => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.13, 0.07), denteM); d.position.set(Math.sin(a) * 0.4, 3.75 + y, 0.5 + Math.cos(a) * 0.26); boca.add(d); (k ? denteI : denteS).push(d); }); }
    marcar(boca, "boca");
    // esôfago
    const pEso = [[0, 3.65, 0.1], [0, 3.2, 0], [0.02, 2.4, 0], [0.1, 1.7, 0], [0.5, 1.2, 0]];
    const eso = tuboVar(pEso, () => 0.17, vidro(0xf09aa0, 0.6)); corpo.add(marcar(eso, "esofago"));
    const bolo = esfera(0.15, mat(CORES.laranja)); corpo.add(marcar(bolo, "esofago"));
    // estômago
    const pEst = [[0.45, 1.28, 0], [0.85, 1.35, 0], [1.25, 0.85, 0.05], [1.1, 0.15, 0.1], [0.5, -0.1, 0.1], [0, 0.12, 0.05], [-0.3, 0.2, 0]];
    const rEst = (t) => (u) => { const b = 0.14 + 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.06)), 0.8) * (1 - 0.35 * u); return b * (1 + 0.07 * Math.sin(u * 14 - t * 3)); };
    const est = tuboVar(pEst, rEst(0), vidro(0xee7f86, 0.5), 60, 26); corpo.add(marcar(est, "estomago"));
    const quimo = Array.from({ length: 26 }, (_, i) => { const m = esfera(0.07 + ale(i) * 0.07, mat(i % 2 ? 0xe0a050 : CORES.laranja), [0, 0, 0], [1, 1, 1], 12); corpo.add(m); return m; });
    const gotas = Array.from({ length: 22 }, () => { const m = esfera(0.05, mat(0x8fd400, { emissive: 0x223300 }), [0, 0, 0], [1, 1.3, 1], 10); corpo.add(m); return m; });
    // duodeno, delgado e grosso
    const pDuo = [[-0.3, 0.2, 0], [-0.75, 0.15, 0], [-0.95, -0.3, 0], [-0.8, -0.75, 0], [-0.2, -0.8, 0], [0.4, -0.75, 0.1]];
    const pDel = [...pDuo, [0.95, -0.95, 0.3], [0.5, -1.25, 0.45], [-0.6, -1.1, 0.35], [-0.95, -1.45, 0.25], [-0.2, -1.6, 0.5], [0.8, -1.45, 0.4], [0.95, -1.9, 0.2], [0.1, -2.0, 0.5], [-0.85, -1.9, 0.35], [-0.7, -2.35, 0.2], [0.2, -2.4, 0.4], [0.6, -2.55, 0.2], [-0.4, -2.65, 0.25], [-1.35, -2.3, 0.1]];
    corpo.add(marcar(tuboVar(pDel, () => 0.19, mat(0xf4a9a0), 260, 14), "delgado"));
    const pGro = [[-1.4, -2.65, 0], [-1.45, -2.0, 0], [-1.5, -1.0, 0], [-1.4, -0.35, 0], [-0.8, -0.35, 0.35], [0.2, -0.5, 0.45], [1.3, -0.25, 0.2], [1.6, -0.7, 0], [1.55, -1.8, 0], [1.4, -2.6, 0], [0.7, -2.95, 0], [0.1, -2.9, -0.1], [0, -3.5, -0.1]];
    corpo.add(marcar(tuboVar(pGro, (u) => (u > 0.86 ? 0.2 : 0.27 + 0.05 * Math.sin(u * 150)), vidro(0xc9705a, 0.72), 260, 18), "grosso"));
    // fígado, vesícula, pâncreas
    const fig = esfera(1, mat(0x8a2f2a), [-0.75, 1.0, 0.1], [1.15, 0.55, 0.6]); fig.rotation.z = 0.22; corpo.add(marcar(fig, "figado"));
    corpo.add(marcar(esfera(0.2, mat(CORES.verde), [-0.95, 0.42, 0.55], [0.8, 1.35, 0.8]), "vesicula"));
    corpo.add(marcar(tuboVar([[-0.65, -0.35, 0], [-0.2, -0.2, -0.15], [0.5, -0.05, -0.35], [1.3, 0.2, -0.45]], (u) => 0.27 * (1 - 0.65 * u) * (1 + 0.1 * Math.sin(u * 60)) + 0.02, mat(0xf2c14e)), "pancreas"));
    const cBile = curva([[-0.95, 0.3, 0.6], [-0.85, 0.0, 0.5], [-0.92, -0.35, 0.3]]), cPan = curva([[0.9, 0.1, -0.1], [0.1, -0.15, 0.15], [-0.6, -0.35, 0.25], [-0.88, -0.45, 0.28]]);
    const fB = fila(corpo, 8, cBile, () => esfera(0.065, mat(0x1fae6a, { emissive: 0x0a3a20 }), [0, 0, 0], [1, 1, 1], 12), { vel: 0.22 });
    const fP = fila(corpo, 12, cPan, () => esfera(0.06, mat(0xffd21f, { emissive: 0x4a3a00 }), [0, 0, 0], [1, 1, 1], 12), { vel: 0.18 });
    const rB = [nome(corpo, "bile", [-1.75, 0.2, 0.9], "#1C8D70", 0.32), nome(corpo, "suco pancreático", [0.95, -0.55, 0.9], "#8A6700", 0.32)];
    // água no grosso
    const agua = Array.from({ length: 26 }, (_, i) => { const m = esfera(0.07, mat(0x2c9be6, { emissive: 0x0a2a44 }), [0, 0, 0], [1, 1.3, 1], 10); corpo.add(m); m.userData.o = curva(pGro).getPointAt(0.08 + 0.7 * (i / 26)); return m; });
    // vilosidades
    const pVil = (x) => [[x, -1.4, 0], [x, 0, 0], [x + 0.06, 1.3, 0], [x + 0.06, 1.75, 0]];
    [-2.1, 0, 2.1].forEach((x) => {
      vilos.add(marcar(tuboVar(pVil(x), (u) => (0.72 - 0.12 * u) * Math.sqrt(Math.max(0.0001, 1 - Math.pow(u, 7))) + 0.001, vidro(0xf4a9a0, 0.38), 40, 28), "vilo"));
      vilos.add(marcar(tubinho([[x - 0.32, -1.6, 0.1], [x - 0.33, 0, 0.12], [x - 0.22, 1.1, 0.12], [x + 0.05, 1.35, 0.12], [x + 0.3, 1.1, 0.12], [x + 0.36, 0, 0.12], [x + 0.32, -1.6, 0.1]], 0.075, mat(0xd3323a)), "capilar"));
      vilos.add(marcar(tuboVar([[x, -1.6, 0], [x, 0, 0], [x + 0.03, 0.8, 0]], (u) => 0.13 * Math.sqrt(Math.max(0.001, 1 - Math.pow(u, 8))), mat(0xffd9a0), 30, 14), "linfa"));
    });
    const base = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.5, 1.6), vidro(0xee8f88, 0.6)); base.position.y = -1.7; vilos.add(marcar(base, "vilo"));
    const nut = Array.from({ length: 36 }, (_, i) => { const gord = i % 3 === 0; const m = esfera(gord ? 0.1 : 0.08, mat(gord ? CORES.laranja : CORES.menta, { emissive: gord ? 0x402000 : 0x0a4a35 }), [0, 0, 0], [1, 1, 1], 12); vilos.add(m); m.userData = { gord, x: -2.1 + (i % 9 % 3) * 2.1, f: ale(i, 4), s: ale(i, 2) > 0.5 ? 1 : -1, y: ale(i, 6) * 1.2 - 0.3 }; return m; });
    nome(vilos, "capilares: glicose e aminoácidos", [0, -2.45, 0.6], "#A3202A", 0.34); nome(vilos, "vaso linfático: gorduras", [0, -2.95, 0.6], "#B05F00", 0.34);
    return {
      animar(dt, passo, t) {
        corpo.visible = passo !== 4; vilos.visible = passo === 4;
        const mast = passo <= 1 ? 0.05 * Math.max(0, Math.sin(t * 6)) : 0; denteI.forEach((d) => (d.position.y = 3.61 + mast));
        const f = (t * 0.22) % 1; bolo.visible = passo <= 1;
        if (passo <= 1) { bolo.position.copy(eso.curva.getPointAt(f)); eso.redesenhar((u) => 0.17 + 0.07 * Math.exp(-Math.pow((u - f) * 14, 2)) - 0.1 * Math.exp(-Math.pow((u - f + 0.13) * 13, 2))); }
        if (passo === 0 || passo === 2) est.redesenhar(rEst(t));
        quimo.forEach((m, i) => { m.visible = passo === 2; if (!m.visible) return; const u = 0.35 + 0.3 * ale(i, 2) + 0.05 * Math.sin(t + i); const p = est.curva.getPointAt(u); m.position.set(p.x + 0.26 * Math.sin(t * 1.3 + i * 2), p.y - 0.05 + 0.2 * Math.cos(t * 1.1 + i), p.z + 0.2 * Math.sin(t + i * 3)); m.scale.setScalar(Math.max(0.35, 1 - (t % 12) * 0.06)); });
        gotas.forEach((m, i) => { m.visible = passo === 2; const u = 0.2 + 0.5 * ale(i, 3), g = (t * 0.35 + ale(i, 5)) % 1, p = est.curva.getPointAt(u), a = i * 2.4; m.position.set(p.x + Math.cos(a) * 0.5 * (1 - g), p.y + Math.sin(a) * 0.5 * (1 - g), p.z + 0.25); });
        fB.andar(t, passo === 3); fP.andar(t, passo === 3); rB.forEach((r) => (r.visible = passo === 3));
        agua.forEach((m, i) => { m.visible = passo === 5; const g = (t * 0.3 + ale(i, 9)) % 1, o = m.userData.o; m.position.set(o.x * (1 + 0.45 * g), o.y + 0.25 * g, o.z + 0.3 + 0.5 * g); m.scale.setScalar(Math.sin(Math.PI * g) + 0.01); });
        if (passo === 4) nut.forEach((m) => { const d = m.userData, g = (d.f + t * 0.11) % 1, e = suave(limitar(g / 0.45)), s = limitar((g - 0.45) / 0.55); const fim = d.gord ? 0 : d.s * 0.33; m.position.set(d.x + d.s * 1.05 * (1 - e) + fim * e, d.y + 0.5 * (1 - e) - s * (d.y + 1.7), 0.14 + 0.5 * (1 - e)); });
      },
    };
  },
});
