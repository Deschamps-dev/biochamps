// Ficha interativa: EPIs, grupos de risco e acidente no laboratório da escola
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, grupo, nome, cilindro, caixa, ale, tubinho } from "./formas.js";

const PARTES = {
  jaleco: { nome: "Jaleco", texto: "Protege a pele e a roupa. Use fechado, com calça comprida e sapato fechado." },
  mascara: { nome: "Máscara", texto: "Reduz o contato com respingos. Para gases ou poeiras, o respirador deve ser o indicado para aquele risco." },
  oculos: { nome: "Óculos de proteção", curto: "Óculos", texto: "Protegem os olhos de respingos e fragmentos. Óculos de grau não substituem." },
  luvas: { nome: "Luvas", texto: "São as últimas a vestir. Não toque no rosto nem no celular com elas. A luva não substitui lavar as mãos." },
  capela: { nome: "Capela de exaustão", curto: "Capela", texto: "É um EPC: puxa os vapores e protege todos no laboratório." },
  extintor: { nome: "Extintor", texto: "Saiba onde fica e se está no prazo de validade." },
  pia: { nome: "Pia", texto: "Para lavar as mãos ao terminar e a pele em caso de respingo." },
  fisico: { nome: "Risco físico (verde)", texto: "Ruído, calor, frio, vibração e radiação. Aqui, o calor do bico de gás." },
  quimico: { nome: "Risco químico (vermelho)", texto: "Poeiras, gases, vapores e produtos que podem ser inalados ou absorvidos." },
  biologico: { nome: "Risco biológico (marrom)", texto: "Vírus, bactérias, fungos e parasitas. Aqui, a placa com cultura." },
  ergonomico: { nome: "Risco ergonômico (amarelo)", texto: "Postura ruim, repetição e ritmo intenso. Aqui, o banco sem apoio." },
  acidente: { nome: "Risco de acidente (azul)", texto: "Quedas, choques, cortes e animais peçonhentos. Aqui, o fio solto e o vidro quebrado." },
};
const PASSOS = [
  { titulo: "O laboratório da escola", texto: "Toque nos objetos e nos botões. Antes de entrar, saiba onde estão a pia, o extintor e a saída.", cam: [1.2, 2.8, 9.8], olhar: [0, 1.2, 0] },
  { titulo: "1. Vista os EPIs", texto: "Primeiro o jaleco, depois a máscara, os óculos e, por último, as luvas. O EPI protege só quem usa.", cam: [-2.3, 1.7, 5.6], olhar: [-2.3, 1.3, 0.9] },
  { titulo: "2. Encontre os riscos", texto: "Cada cor é um grupo: verde físico, vermelho químico, marrom biológico, amarelo ergonômico e azul de acidente.", cam: [1.2, 3.2, 8.6], olhar: [0.6, 1.1, 0] },
  { titulo: "3. Proteger todos primeiro", texto: "A capela puxa os vapores para fora. Por proteger todos, a medida coletiva (EPC) vem antes do EPI.", cam: [2.2, 2.2, 6.6], olhar: [2.0, 1.7, -0.6] },
  { titulo: "4. Um produto caiu na pele", texto: "Avise o professor e lave logo com bastante água corrente, tirando a roupa atingida. Não passe pomada nem outro produto. Procure atendimento.", cam: [-0.3, 2.3, 5.8], olhar: [-0.6, 1.4, 0.2] },
];
iniciarFicha({
  partes: PARTES, chips: ["jaleco", "mascara", "oculos", "luvas", "capela", "extintor", "pia"], passos: PASSOS,
  rotuloComecar: "Vestir os EPIs ›", girarNoInicio: false, distMin: 3, distMax: 22,
  construir({ THREE, cena, mat, marcar }) {
    const inox = () => mat(0xcfd4dd, { metalness: 0.35 }), mad = () => mat(0xf2efff);
    // sala
    cena.add(caixa(9, 0.12, 5, mat(0xe6e2fb), [0, -0.06, 0]), caixa(9, 3.9, 0.12, mat(0xf4f2ff), [0, 1.95, -2.5]));
    // bancada
    const banc = grupo(cena); banc.add(caixa(3.9, 0.12, 1.3, mat(0x4a4d57), [0.4, 1.0, 0]), caixa(3.7, 0.95, 1.1, mad(), [0.4, 0.48, 0]));
    // pia
    const pia = grupo(cena); pia.add(caixa(0.8, 0.05, 0.7, inox(), [-1.0, 1.08, 0]), caixa(0.6, 0.02, 0.5, mat(0x8a909c), [-1.0, 1.11, 0]), tubinho([[-1.0, 1.08, -0.42], [-1.0, 1.75, -0.42], [-1.0, 1.9, -0.2], [-1.0, 1.72, -0.02]], 0.045, inox(), false, 24)); marcar(pia, "pia");
    // capela
    const cap = grupo(cena); const vid = mat(0x9fd8ff, { transparent: true, opacity: 0.25, depthWrite: false }); cap.add(caixa(1.7, 1.0, 1.2, mad(), [3.3, 0.5, -1.6]), caixa(0.1, 1.6, 1.2, inox(), [2.5, 1.8, -1.6]), caixa(0.1, 1.6, 1.2, inox(), [4.1, 1.8, -1.6]), caixa(1.7, 0.15, 1.2, inox(), [3.3, 2.65, -1.6]), caixa(1.6, 0.8, 0.04, vid, [3.3, 2.2, -1.02]), cilindro(0.25, 0.25, 1.1, inox(), [3.3, 3.25, -1.6])); marcar(cap, "capela");
    const frasco = (x, y, z, c, id) => { const g = grupo(cena); g.add(cilindro(0.06, 0.24, 0.34, mat(c, { transparent: true, opacity: 0.8 }), [0, 0.17, 0]), cilindro(0.06, 0.06, 0.2, mat(0xffffff, { transparent: true, opacity: 0.5 }), [0, 0.42, 0])); g.position.set(x, y, z); return marcar(g, id); };
    frasco(3.3, 1.0, -1.5, 0xe0457a, "quimico"); frasco(0.35, 1.06, -0.25, 0xd8323c, "quimico"); frasco(0.75, 1.06, 0.1, 0xff8a3c, "quimico");
    const vap = Array.from({ length: 14 }, (_, i) => { const m = esfera(0.09, mat(0xe0457a, { transparent: true, opacity: 0.45 }), [0, 0, 0], [1, 1, 1], 10); cena.add(m); return m; });
    // bico de gás
    const bico = grupo(cena); bico.add(cilindro(0.18, 0.2, 0.06, mat(0x555a66), [0, 0.03, 0]), cilindro(0.05, 0.05, 0.4, mat(0x8a909c), [0, 0.25, 0])); const chama = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.42, 16), mat(0x3b8bff, { emissive: 0x2255ff, transparent: true, opacity: 0.85 })); chama.position.y = 0.66; bico.add(chama); bico.position.set(1.4, 1.06, 0); marcar(bico, "fisico");
    // placa com cultura
    const pl = grupo(cena); pl.add(cilindro(0.26, 0.26, 0.07, mat(0xffe2b0, { transparent: true, opacity: 0.85 }), [0, 0.04, 0])); for (let i = 0; i < 9; i++) pl.add(esfera(0.03, mat(0x7a4a20), [(ale(i) - 0.5) * 0.34, 0.09, (ale(i, 2) - 0.5) * 0.34], [1, 0.6, 1], 8)); pl.position.set(1.95, 1.06, 0.2); marcar(pl, "biologico");
    // banco
    const bn = grupo(cena); bn.add(cilindro(0.3, 0.3, 0.08, mat(0xf2c200), [0, 0.8, 0])); [0, 1, 2, 3].forEach((i) => bn.add(cilindro(0.03, 0.03, 0.8, inox(), [Math.cos(i * 1.57 + 0.78) * 0.2, 0.4, Math.sin(i * 1.57 + 0.78) * 0.2], 8))); bn.position.set(1.0, 0, 1.35); marcar(bn, "ergonomico");
    // fio solto e vidro quebrado
    const fio = grupo(cena); fio.add(tubinho([[2.4, 0.5, 0.4], [2.7, 0.04, 0.8], [2.3, 0.04, 1.4], [2.9, 0.04, 1.7], [3.5, 0.04, 1.2]], 0.04, mat(0x141414), false, 50)); for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.TetrahedronGeometry(0.1), mat(0x9fd8ff, { transparent: true, opacity: 0.8 })); c.position.set(3.0 + ale(i) * 0.6, 0.06, 0.5 + ale(i, 2) * 0.4); c.rotation.set(i, i * 2, 0); fio.add(c); } marcar(fio, "acidente");
    // extintor
    const ex = grupo(cena); ex.add(cilindro(0.17, 0.17, 0.7, mat(0xd01820), [0, 0, 0]), cilindro(0.06, 0.1, 0.14, mat(0x141414), [0, 0.42, 0]), tubinho([[0.05, 0.45, 0], [0.26, 0.3, 0.05], [0.24, -0.1, 0.05]], 0.03, mat(0x141414), false, 16)); ex.position.set(-0.2, 1.75, -2.25); marcar(ex, "extintor"); cena.add(caixa(1.1, 2.4, 0.06, mat(CORES.verde), [-3.6, 1.2, -2.42])); nome(cena, "saída", [-3.6, 2.7, -2.3], "#1C8D70", 0.3);
    // estudante
    const es = grupo(cena), pele = mat(0x9a6440), roupa = mat(0x6b5cf0), calca = mat(0x2a2d44); es.add(esfera(0.26, pele, [0, 1.95, 0]), esfera(0.285, mat(0x221a18), [0, 2.02, -0.05], [1, 0.95, 1]), cilindro(0.21, 0.27, 0.8, roupa, [0, 1.28, 0])); [-1, 1].forEach((s) => { es.add(cilindro(0.11, 0.09, 0.9, calca, [s * 0.13, 0.45, 0], 14), caixa(0.15, 0.1, 0.32, mat(0x141414), [s * 0.13, 0.05, 0.06])); [-0.09, 0.09].forEach(() => es.add(esfera(0.03, mat(0x141414), [s * 0.09, 1.98, 0.245], [1, 1, 0.5], 8))); });
    const maos = [-1, 1].map((s) => { const b = grupo(es); b.add(cilindro(0.06, 0.07, 0.42, roupa, [0, -0.21, 0], 12), cilindro(0.05, 0.06, 0.36, pele, [0, -0.58, 0], 12), esfera(0.08, pele, [0, -0.82, 0], [1, 1.2, 0.8], 14)); b.position.set(s * 0.3, 1.62, 0); b.userData.s = s; return b; });
    const jal = grupo(es); const br = () => mat(0xffffff); jal.add(cilindro(0.245, 0.36, 1.05, br(), [0, 1.17, 0], 30), cilindro(0.1, 0.25, 0.12, br(), [0, 1.73, 0], 24), caixa(0.02, 1.0, 0.02, mat(0xb8b4d8), [0, 1.17, 0.31])); jal.children[2].rotation.x = -0.11; const mang = maos.map((b) => { const m = cilindro(0.085, 0.095, 0.66, br(), [0, -0.32, 0], 14); b.add(marcar(m, "jaleco")); return m; }); marcar(jal, "jaleco");
    const mas = grupo(es); mas.add(esfera(0.17, mat(0x8fd0f5), [0, 1.86, 0.14], [1.1, 0.75, 0.9])); marcar(mas, "mascara"); const ocu = grupo(es); ocu.add(caixa(0.46, 0.15, 0.1, mat(CORES.menta, { transparent: true, opacity: 0.6 }), [0, 1.99, 0.25]), caixa(0.56, 0.05, 0.3, mat(CORES.verde), [0, 2.0, 0.09])); marcar(ocu, "oculos");
    const luv = maos.map((b) => { const m = esfera(0.105, mat(CORES.roxo), [0, -0.82, 0], [1, 1.25, 0.9], 16), c = cilindro(0.085, 0.075, 0.18, mat(CORES.roxo), [0, -0.68, 0], 14); const g = grupo(b, m, c); return marcar(g, "luvas"); });
    const itens = [[jal, ...mang], [mas], [ocu], luv]; const base = itens.map((l) => l.map((o) => o.position.clone()));
    const nE = ["1. jaleco", "2. máscara", "3. óculos", "4. luvas"].map((x) => nome(cena, x, [-2.3, 2.75, 0.9], "#3815E8", 0.26));
    // círculos de risco
    const CR = [[1.4, 2.15, 0, 0x18a558, "fisico", "físico", "#1C8D70"], [0.45, 2.0, 0, 0xd8202c, "quimico", "químico", "#C22020"], [2.35, 1.72, 0.3, 0x7a4a20, "biologico", "biológico", "#7A4A20"], [0.7, 0.55, 1.7, 0xf2c200, "ergonomico", "ergonômico", "#8A6700"], [3.1, 0.6, 1.4, 0x2060e0, "acidente", "acidente", "#2060E0"]].map(([x, y, z, c, id, tx, hx]) => { const g = grupo(cena); const m = esfera(0.17, mat(c, { emissive: c, emissiveIntensity: 0.35 })); g.add(marcar(m, id)); nome(g, tx, [0, 0.33, 0], hx, 0.24); g.position.set(x, y, z); return g; });
    // acidente
    const agua = Array.from({ length: 26 }, () => { const m = esfera(0.045, mat(0x2c9be6, { emissive: 0x0a2a55 }), [0, 0, 0], [1, 1.6, 1], 8); cena.add(m); return m; }); const resp = Array.from({ length: 7 }, (_, i) => { const m = esfera(0.035, mat(0xff5a1f, { emissive: 0x661a00 }), [0, 0, 0], [1, 1, 1], 8); cena.add(m); return m; }); const nA = nome(cena, "água corrente", [-0.05, 2.25, 0.3], "#2C7BD6", 0.28), nEPC = nome(cena, "EPC: protege todos", [2.6, 3.15, -0.9], "#1C8D70", 0.3);
    return {
      animar(dt, passo, t) {
        chama.scale.y = 1 + 0.15 * Math.sin(t * 13);
        es.position.set(passo === 4 ? -1.35 : -2.3, 0, passo === 4 ? 0.85 : 0.9); es.rotation.y = passo === 4 ? 2.75 : 0;
        maos.forEach((b) => { const s = b.userData.s; b.rotation.set(passo === 4 ? -1.15 : 0, 0, passo === 4 ? 0 : s * 0.16); });
        itens.forEach((l, i) => { const q = passo === 1 ? suave(limitar((t - 0.8 - i * 1.7) / 1.1)) : passo === 4 && i === 3 ? 0 : 1; l.forEach((o, k) => { o.visible = q > 0.01; o.position.copy(base[i][k]); o.position.z += (1 - q) * 0.9; }); nE[i].visible = passo === 1 && t > 0.8 + i * 1.7 && (i === 3 || t < 0.8 + (i + 1) * 1.7); });
        CR.forEach((g, i) => { g.visible = passo === 2 && t > i * 0.7; g.scale.setScalar(1 + 0.07 * Math.sin(t * 3 + i)); });
        vap.forEach((m, i) => { m.visible = passo === 3; const f = (i / 14 + t * 0.2) % 1; m.position.set(3.3 + 0.18 * Math.sin(i * 2 + t) * (1 - f), 1.55 + 2.2 * f, -1.55); m.scale.setScalar(0.6 + f * 0.7); }); nEPC.visible = passo === 3;
        agua.forEach((m, i) => { m.visible = passo === 4 && t > 1; const f = (i / 26 + t * 0.9) % 1; m.position.set(-1.0 + 0.05 * Math.sin(i * 5), 1.7 - 0.6 * f, 0.0 + 0.04 * Math.cos(i * 3)); }); resp.forEach((m, i) => { m.visible = passo === 4 && t < 5; const p = new THREE.Vector3(0, -0.8, 0.09).applyMatrix4(maos[1].matrix).applyMatrix4(es.matrix); m.position.set(p.x + (ale(i) - 0.5) * 0.12, p.y + 0.08 + (ale(i, 2) - 0.5) * 0.06, p.z + (ale(i, 3) - 0.5) * 0.12); m.scale.setScalar(1 - limitar((t - 1.5) / 3) * 0.95); }); nA.visible = passo === 4 && t > 1;
      },
    };
  },
});
