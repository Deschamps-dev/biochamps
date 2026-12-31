// Ficha interativa: ciclo do Schistosoma mansoni e onde interrompê-lo
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, grupo, nome, cilindro, caixa, pessoa, tubinho, tuboVar, curva, fila, ale } from "./formas.js";

const PARTES = {
  doente: { nome: "Pessoa com esquistossomose", curto: "Pessoa doente", texto: "É o hospedeiro definitivo: nela, os vermes adultos se reproduzem de forma sexuada." },
  casa: { nome: "Casa sem esgoto", texto: "Sem coleta e tratamento, as fezes com ovos chegam ao rio." },
  rio: { nome: "Água doce", curto: "Rio", texto: "Rios, lagoas e açudes de água lenta são o ambiente do caramujo." },
  caramujo: { nome: "Caramujo Biomphalaria", curto: "Caramujo", texto: "É o hospedeiro intermediário: nele, o verme se multiplica de forma assexuada." },
  ovo: { nome: "Ovo", texto: "Sai nas fezes e tem um espinho lateral. Na água, libera o miracídio." },
  miracidio: { nome: "Miracídio", texto: "Larva coberta de cílios, que nada até o caramujo." },
  cercaria: { nome: "Cercária", texto: "Larva de cauda bifurcada que sai do caramujo e penetra na pele." },
  banhista: { nome: "Pessoa em contato com a água", curto: "Banhista", texto: "Pode se infectar ao tomar banho, lavar roupa, pescar ou brincar na água contaminada." },
  verme: { nome: "Vermes adultos", texto: "O macho, mais largo, abriga a fêmea, fina e comprida, em um canal do corpo." },
  veia: { nome: "Veia do intestino", texto: "Os adultos vivem em veias do intestino e do fígado e ali põem ovos." },
};
const V = { cam: [0.4, 3.4, 9.6], olhar: [0.4, 0.5, 0] };
const PASSOS = [
  { titulo: "Um rio na Zona da Mata", texto: "A esquistossomose é endêmica nesta região de Pernambuco. Toque nas partes da cena. Ovos e larvas estão muito ampliados.", ...V },
  { titulo: "1. Os ovos chegam à água", texto: "Os ovos saem nas fezes da pessoa doente. Sem esgoto tratado, vão parar no rio.", ...V },
  { titulo: "2. O miracídio busca o caramujo", texto: "Na água, o ovo libera o miracídio, que nada e entra no caramujo. Lá dentro, multiplica-se.", cam: [1.6, 2, 6], olhar: [1.6, 0.1, 0.4] },
  { titulo: "3. A cercária entra pela pele", texto: "O caramujo libera milhares de cercárias. Elas penetram na pele de quem está na água, o que pode causar coceira.", cam: [2.4, 2, 6.4], olhar: [2.4, 0.4, 0] },
  { titulo: "4. Vermes nas veias", texto: "Os adultos vivem em casais nas veias do intestino e do fígado. Os ovos presos nos tecidos causam inflamação. Outros saem nas fezes, e o ciclo recomeça.", cam: [0, 0.8, 7], olhar: [0, 0, 0] },
  { titulo: "5. Onde quebrar o ciclo?", texto: "Tratar o esgoto impede a chegada dos ovos. Tratar as pessoas, controlar os caramujos e evitar água suspeita completam a prevenção.", ...V },
];
iniciarFicha({
  partes: PARTES, chips: ["doente", "casa", "rio", "caramujo", "banhista"], passos: PASSOS, envolventes: ["veia", "rio"],
  rotuloComecar: "Seguir o verme ›", girarNoInicio: false, distMin: 3, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const ext = grupo(cena), veia = grupo(cena), D = THREE.DoubleSide;
    // terreno e rio
    ext.add(caixa(3.8, 0.9, 5, mat(0x6fbf73), [-2.4, -0.45, 0]), caixa(5.2, 0.1, 5, mat(0xc9a877), [2.1, -0.95, 0])); const agua = caixa(5.2, 0.62, 5, mat(0x3a9fe0, { transparent: true, opacity: 0.42, depthWrite: false }), [2.1, -0.55, 0]); ext.add(marcar(agua, "rio"));
    for (let i = 0; i < 12; i++) { const x = -0.75 + ale(i) * 0.4, z = -2.2 + i * 0.38; if (Math.abs(z - 0.6) > 0.5) ext.add(tubinho([[x, 0, z], [x + 0.05, 0.35, z], [x + 0.2, 0.6 + ale(i, 3) * 0.3, z]], 0.025, mat(0x2f8a45), false, 8)); }
    [[-3.9, -1.9], [-1.6, -2.1]].forEach(([x, z]) => ext.add(cilindro(0.08, 0.1, 0.9, mat(0x8a5a30), [x, 0.45, z], 10), esfera(0.55, mat(0x3aa35a), [x, 1.2, z], [1, 0.9, 1], 18)));
    const casa = grupo(ext); casa.add(caixa(1.5, 1.05, 1.2, mat(0xffd9a8), [0, 0.52, 0]), caixa(0.32, 0.62, 0.04, mat(0x8a5a30), [0.3, 0.31, 0.61]), caixa(0.3, 0.3, 0.04, mat(0x7fc8ff), [-0.35, 0.62, 0.61])); const tel = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.6, 4), mat(0xc2562e)); tel.rotation.y = Math.PI / 4; tel.position.y = 1.35; tel.scale.z = 0.85; casa.add(tel); casa.position.set(-2.9, 0, -0.7); marcar(casa, "casa");
    const cano = [[-2.2, 0.06, 0.15], [-1.7, 0.06, 0.5], [-1.0, 0.06, 0.6], [-0.45, 0.02, 0.6]]; ext.add(marcar(tubinho(cano, 0.1, mat(0x7a7f8c), false, 30), "casa"));
    const dt1 = pessoa(mat, CORES.laranja, 0x8a5a3a); dt1.scale.setScalar(0.72); dt1.position.set(-1.55, 0, 1.35); ext.add(marcar(dt1, "doente")); const ban = pessoa(mat, CORES.roxo, 0xc98d63); ban.scale.setScalar(0.8); ban.position.set(3.65, -0.9, -0.3); ext.add(marcar(ban, "banhista"));
    // caramujo
    const car = grupo(ext); const esp = tuboVar(Array.from({ length: 60 }, (_, i) => { const a = i / 59 * Math.PI * 5, r = 0.07 + 0.33 * i / 59; return [Math.cos(a) * r, Math.sin(a) * r, 0]; }), (u) => 0.03 + 0.12 * u, mat(0xa8703a), 160, 16); esp.position.y = 0.42; car.add(esp, tuboVar([[-0.55, 0.02, 0], [0, 0.0, 0], [0.55, 0.06, 0], [0.72, 0.2, 0]], (u) => 0.05 + 0.1 * Math.sin(Math.PI * Math.min(1, u * 0.85 + 0.1)), mat(0x6b5a4a), 30, 14)); [-0.07, 0.07].forEach((z) => car.add(tubinho([[0.7, 0.22, z], [0.82, 0.4, z * 1.6], [0.86, 0.55, z * 2]], 0.018, mat(0x6b5a4a), false, 8))); car.position.set(1.7, -0.82, 0.7); car.scale.setScalar(1.05); marcar(car, "caramujo");
    // ovo, miracídio, cercária (ampliados)
    const ovo = () => { const g = new THREE.Group(); g.add(esfera(0.11, mat(0xffc83c, { emissive: 0x3a2800 }), [0, 0, 0], [1.5, 0.9, 0.9], 16)); const e = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), mat(0xffc83c)); e.position.set(-0.08, 0.12, 0); e.rotation.z = 0.5; g.add(e); return marcar(g, "ovo"); };
    const mir = () => { const g = new THREE.Group(); g.add(esfera(0.1, mat(CORES.menta, { emissive: 0x0a4a35 }), [0, 0, 0], [1.7, 0.85, 0.85], 16)); for (let i = 0; i < 16; i++) { const a = i * 2.4, x = -0.14 + (i / 15) * 0.28; g.add(tubinho([[x, Math.cos(a) * 0.07, Math.sin(a) * 0.07], [x - 0.02, Math.cos(a) * 0.11, Math.sin(a) * 0.11], [x - 0.05, Math.cos(a) * 0.14, Math.sin(a) * 0.14]], 0.006, mat(0xffffff), false, 3)); } return marcar(g, "miracidio"); };
    const cer = () => { const g = new THREE.Group(), m = mat(0xff4f7a, { emissive: 0x440a1a }); g.add(esfera(0.07, m, [0.1, 0, 0], [1.5, 0.9, 0.9], 14), tubinho([[0.02, 0, 0], [-0.1, 0.01, 0], [-0.2, 0, 0]], 0.02, m, false, 8), tubinho([[-0.2, 0, 0], [-0.26, 0.04, 0], [-0.32, 0.09, 0]], 0.013, m, false, 5), tubinho([[-0.2, 0, 0], [-0.26, -0.04, 0], [-0.32, -0.09, 0]], 0.013, m, false, 5)); return marcar(g, "cercaria"); };
    const cO = curva([[-1.55, 0.6, 1.35], [-2.2, 0.45, 0.6], [-1.7, 0.28, 0.55], [-1.0, 0.26, 0.6], [-0.45, 0.2, 0.62], [0, -0.45, 0.7], [0.8, -0.6, 0.9]]); const fO = fila(ext, 9, cO, ovo, { vel: 0.09 });
    const cM = curva([[0.2, -0.4, 1.5], [0.6, -0.25, 1.2], [1.0, -0.5, 1.5], [1.4, -0.3, 1.0], [1.7, -0.42, 0.75]]); const fM = fila(ext, 6, cM, mir, { vel: 0.13 }); const oP = [0, 1, 2].map((i) => { const o = ovo(); o.position.set(0.0 + i * 0.3, -0.68, 1.75 - i * 0.12); ext.add(o); return o; });
    const cC = [0, 1, 2].map((k) => curva([[1.75, -0.4, 0.75], [2.2, -0.25 + k * 0.08, 0.95 - k * 0.5], [2.8, -0.55 + k * 0.12, 0.35 - k * 0.3], [3.5, -0.45 + k * 0.08, -0.28]])); const fC = cC.map((c) => fila(ext, 6, c, cer, { vel: 0.14 }));
    // onde interromper
    const R1 = [nome(ext, "ovos", [-0.6, 0.85, 0.9], "#8A6700", 0.34)], R2 = [nome(ext, "miracídio", [0.55, 0.25, 1.4], "#1C8D70", 0.26), nome(ext, "caramujo", [2.35, 0.4, 0.8], "#7A4A20", 0.26)], R3 = [nome(ext, "cercárias", [2.45, 0.35, 0.8], "#B0204A", 0.28)], R5 = [["1. esgoto tratado", [-1.7, 2.35, 0]], ["2. praziquantel", [-1.9, 1.75, 1.6]], ["3. controlar caramujos", [1.75, 0.55, 1.2]], ["4. evitar água suspeita", [2.6, 1.25, -0.2]]].map(([x, p]) => nome(ext, x, p, "#1C8D70", 0.36));
    const ete = grupo(ext); ete.add(cilindro(0.42, 0.42, 0.4, mat(CORES.menta), [-0.95, 0.2, 0.6], 30), cilindro(0.36, 0.36, 0.05, mat(0x2c9be6), [-0.95, 0.4, 0.6], 30));
    // veia com casal de vermes
    veia.add(marcar(tuboVar([[-4, 0.4, 0], [-1.5, 0, 0], [1.5, 0.15, 0], [4, -0.3, 0]], () => 1.15, mat(0x5a6ad8, { transparent: true, opacity: 0.25, side: D, depthWrite: false }), 40, 34), "veia")); const pm = [[-1.9, 0.1, 0], [-1.1, 0.4, 0.1], [-0.3, -0.05, 0.15], [0.5, 0.35, 0.1], [1.4, 0.0, 0]]; const macho = tuboVar(pm, (u, a) => 0.27 * Math.pow(Math.sin(Math.PI * (u * 0.9 + 0.06)), 0.5) * (1 - 0.45 * Math.exp(-Math.pow((((a - Math.PI / 2 + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 1.6, 2))), mat(0xf2e6d0), 90, 26); const femea = tuboVar([[-2.5, -0.35, 0.3], [-1.7, 0.2, 0.32], [-1.1, 0.42, 0.36], [-0.3, 0.0, 0.42], [0.5, 0.38, 0.36], [1.5, 0.35, 0.3], [2.2, 0.55, 0.2]], (u) => 0.075 * Math.sqrt(Math.sin(Math.PI * (u * 0.96 + 0.02))), mat(0x8a4a5a), 110, 12); veia.add(marcar(macho, "verme"), marcar(femea, "verme")); const cV = curva([[2.2, 0.5, 0.35], [2.6, 0.7, 0.3], [3.1, 1.2, 0.2], [3.4, 1.9, 0.1]]); const fV = fila(veia, 5, cV, ovo, { vel: 0.12 }); const hv = fila(veia, 16, curva([[-4, 0.2, -0.3], [-1.5, -0.45, -0.2], [1.5, -0.4, -0.2], [4, -0.7, -0.3]]), () => esfera(0.15, mat(0xd3222a), [0, 0, 0], [1, 0.45, 1], 14), { vel: 0.05, espalhar: 0.5 }); nome(veia, "macho", [-0.8, 0.95, 0.9], "#8A6700", 0.32); nome(veia, "fêmea", [-2.3, -0.75, 0.9], "#8A4A5A", 0.32); nome(veia, "ovos", [2.3, 1.4, 0.8], "#8A6700", 0.32);
    return {
      animar(dt, passo, t) {
        ext.visible = passo !== 4; veia.visible = passo === 4; if (passo === 4) { fV.andar(t); hv.andar(t); veia.position.y = 0.06 * Math.sin(t); femea.rotation.x = 0.05 * Math.sin(t * 2); return; }
        fO.andar(t, passo === 1); fM.andar(t, passo === 2); fM.ms.forEach((m, i) => { m.rotation.x += dt * 4; m.rotation.z = 0.35 * Math.sin(t * 3 + i); }); oP.forEach((o) => (o.visible = passo === 2)); fC.forEach((f, k) => { f.andar(t + k * 0.4, passo === 3); f.ms.forEach((m, i) => (m.rotation.z = -0.1 + 0.3 * Math.sin(t * 9 + i))); });
        R1.forEach((r) => (r.visible = passo === 1)); R2.forEach((r) => (r.visible = passo === 2)); R3.forEach((r) => (r.visible = passo === 3)); R5.forEach((r, i) => (r.visible = passo === 5 && t > 0.5 + i * 0.9)); ete.visible = passo === 5; ete.scale.setScalar(passo === 5 ? 0.01 + suave(limitar(t)) : 1); if (passo === 5) ete.position.set(0.95 * (1 - ete.scale.x) * -1, 0, 0.6 * (1 - ete.scale.x));
        car.position.x = 1.7 + 0.05 * Math.sin(t * 0.6);
      },
    };
  },
});
