// Ficha interativa: fases da mitose, crossing-over e as duas divisões da meiose (célula com 2n = 4)
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  materno: { nome: "Cromossomos de origem materna", curto: "Origem materna", texto: "Em rosa. Cada um tem um homólogo, do mesmo tamanho, de origem paterna." },
  paterno: { nome: "Cromossomos de origem paterna", curto: "Origem paterna", texto: "Em azul. Homólogos têm genes para as mesmas características, mas podem ter versões diferentes deles." },
  fuso: { nome: "Fibras do fuso", curto: "Fuso", texto: "Microtúbulos que se ligam aos centrômeros e levam os cromossomos aos polos." },
  centriolo: { nome: "Centrossomo", curto: "Centrossomo", texto: "Organiza o fuso nas células animais. Nele ficam os centríolos." },
  celula: { nome: "Célula", texto: "Este modelo tem 2n = 4: dois pares de homólogos. A célula humana tem 2n = 46." },
  carioteca: { nome: "Carioteca", texto: "Desfaz-se no fim da prófase e se refaz na telófase." },
};
const PASSOS = [
  { titulo: "Célula em divisão", texto: "Modelo com 2n = 4: dois pares de homólogos. Rosa veio da mãe; azul, do pai. Toque nas partes para conhecer.", cam: [0, 2, 10], olhar: [0, 0, 0] },
  { titulo: "1. Prófase", texto: "Os cromossomos se condensam, cada um com duas cromátides. A carioteca se desfaz e o fuso se forma.", cam: [0, 1.5, 9], olhar: [0, 0, 0] },
  { titulo: "2. Metáfase", texto: "Os cromossomos se alinham no meio da célula. É a fase de máxima condensação.", cam: [0, 1.5, 9], olhar: [0, 0, 0] },
  { titulo: "3. Anáfase", texto: "As cromátides-irmãs se separam e são puxadas para polos opostos.", cam: [0, 1.5, 9], olhar: [0, 0, 0] },
  { titulo: "4. Telófase e citocinese", texto: "Formam-se dois núcleos e o citoplasma se divide. As duas células têm os mesmos 4 cromossomos da célula-mãe.", cam: [0, 1.5, 11], olhar: [0, 0, 0] },
  { titulo: "5. Meiose: crossing-over", texto: "Na prófase I, os homólogos se emparelham e trocam pedaços. Surgem cromátides com combinações novas de genes.", cam: [0, 0.5, 7], olhar: [0, 0, 0] },
  { titulo: "6. Meiose I: separam-se os homólogos", texto: "Os pares se separam, mas as cromátides-irmãs continuam unidas. Cada célula fica com 2 cromossomos duplicados: é a divisão reducional.", cam: [0, 1.5, 11], olhar: [0, 0, 0] },
  { titulo: "7. Meiose II: separam-se as cromátides", texto: "Sem nova duplicação do DNA, as cromátides-irmãs se separam. Resultado: quatro células haploides, com 2 cromossomos cada e diferentes entre si.", cam: [0, 1.5, 12], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["materno", "paterno", "fuso", "centriolo"], passos: PASSOS, envolventes: ["celula", "carioteca"],
  rotuloComecar: "Começar a divisão ›", girarNoInicio: false, distMin: 3, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const ROSA = 0xe5487d, AZUL = 0x2c7bd6;
    // braço de cromátide: dois bastões; "ponta" pode ter a cor do homólogo (recombinação)
    function cromatide(cor, tam, parte, corPonta) {
      const g = new THREE.Group(), m = mat(cor);
      for (const d of [-1, 1]) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, tam * 0.55, 6, 12), m); b.position.y = d * (tam * 0.275 + 0.1); g.add(b); }
      marcar(g, parte);
      const ponta = new THREE.Mesh(new THREE.CapsuleGeometry(0.135, tam * 0.2, 6, 12), mat(corPonta ?? cor)); ponta.position.y = tam * 0.45 + 0.1; g.add(ponta); g.userData.ponta = ponta;
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), mat(CORES.menta)); g.add(c);
      return g;
    }
    const mCel = mat(0xb9b0ff, { transparent: true, opacity: 0.22, depthWrite: false });
    const cels = Array.from({ length: 4 }, () => { const c = new THREE.Mesh(new THREE.SphereGeometry(2.6, 40, 28), mCel); cena.add(marcar(c, "celula")); return c; });
    const cari = new THREE.Mesh(new THREE.SphereGeometry(1.7, 32, 22), mat(0x6f5cff, { transparent: true, opacity: 0.3, depthWrite: false })); cena.add(marcar(cari, "carioteca"));
    // fuso
    const fuso = new THREE.Group(); cena.add(fuso); const mF = mat(CORES.laranja, { transparent: true, opacity: 0.7 });
    const curvaFuso = (y, z) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.2, 0, 0), new THREE.Vector3(0, y * 2, z * 2), new THREE.Vector3(2.2, 0, 0));
    for (const y of [-1.5, -0.5, 0.5, 1.5]) for (const z of [-0.35, 0.35]) fuso.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(curvaFuso(y, z), 30, 0.022, 5), mF), "fuso"));
    const cs = [-1, 1].map((s) => { const g = new THREE.Group(); const a = tubo([-0.18, 0, 0], [0.18, 0, 0], 0.09, mat(CORES.verde)), b = tubo([0, -0.18, 0.2], [0, 0.18, 0.2], 0.09, mat(CORES.verde)); g.add(a, b); g.position.x = s * 2.2; cena.add(marcar(g, "centriolo")); return g; });
    // 4 cromossomos: 2 pares (grande e pequeno); ordem: rosa grande, azul grande, rosa pequeno, azul pequeno
    const base = [[ROSA, 1.3, "materno", AZUL], [AZUL, 1.3, "paterno", ROSA], [ROSA, 0.8, "materno", AZUL], [AZUL, 0.8, "paterno", ROSA]];
    const pares = base.map(([cor, tam, parte, outra]) => { const a = cromatide(cor, tam, parte), b = cromatide(cor, tam, parte, outra); cena.add(a, b); return [a, b]; });
    const ponta = (r) => pares.forEach(([, b], i) => b.userData.ponta.material.color.setHex(r ? base[i][3] : base[i][0]));
    const poe = (i, x, y, z, ab) => { const [a, b] = pares[i]; a.position.set(x - ab, y, z); b.position.set(x + ab, y, z); const f = ab < 0.3 ? 0.22 : 0; a.rotation.z = f * 0.4; b.rotation.z = -f * 0.4; };
    const rot = (txt, cor = "#3815E8") => { const r = rotulo(txt, { cor, altura: 0.42 }); cena.add(r); return r; };
    const rN = [rot("2n = 4"), rot("2n = 4")], rH = [rot("n = 2", "#1C8D70"), rot("n = 2", "#1C8D70"), rot("n = 2", "#1C8D70"), rot("n = 2", "#1C8D70")];
    const Y = [1.55, 0.5, -0.5, -1.45];
    return {
      animar(dt, passo, t) {
        cels.forEach((c, i) => { c.visible = i === 0; c.position.set(0, 0, 0); c.scale.setScalar(1); });
        cari.visible = passo === 1; fuso.visible = [0, 1, 2, 3].includes(passo); cs.forEach((c) => (c.visible = passo <= 3)); fuso.scale.setScalar(1);
        [...rN, ...rH].forEach((r) => (r.visible = false));
        pares.flat().forEach((p) => { p.scale.setScalar(0.62); p.rotation.set(0, 0, 0); });
        ponta(passo >= 5);
        if (passo === 0 || passo === 2) { const s = passo === 0 ? 1 : suave(limitar(t / 1.8)); const ini = [[-0.8, 0.6], [0.7, 0.7], [-0.5, -0.8], [0.8, -0.6]]; for (let i = 0; i < 4; i++) poe(i, ini[i][0] * (1 - s), ini[i][1] * (1 - s) + Y[i] * s, 0, 0.11); }
        if (passo === 1) {
          const s = suave(limitar(t / 2.5)); const ini = [[-0.8, 0.6], [0.7, 0.7], [-0.5, -0.8], [0.8, -0.6]];
          for (let i = 0; i < 4; i++) { poe(i, ini[i][0], ini[i][1], 0, 0.11); pares[i].forEach((p) => p.scale.set(0.62 * (0.35 + 0.65 * s), 0.62 * (0.5 + 0.5 * s), 0.62 * (0.35 + 0.65 * s))); }
          cari.material.opacity = 0.35 * (1 - s); fuso.scale.setScalar(0.2 + 0.8 * s); cs.forEach((c, i) => (c.position.x = (i ? 1 : -1) * 2.2 * (0.2 + 0.8 * s)));
        } else cs.forEach((c, i) => (c.position.x = (i ? 1 : -1) * 2.2));
        if (passo === 3) { const s = suave(limitar(((t % 5) - 0.6) / 2.6)); for (let i = 0; i < 4; i++) { poe(i, 0, Y[i] * (1 - 0.4 * s), 0, 0.11 + 1.4 * s); } }
        if (passo === 4) {
          const s = suave(limitar((t - 0.3) / 2)); cels[1].visible = true;
          cels[0].position.x = -1.75 * s; cels[1].position.x = 1.75 * s; cels[0].scale.setScalar(1 - 0.36 * s); cels[1].scale.setScalar(1 - 0.36 * s);
          for (let i = 0; i < 4; i++) { const px = [-0.45, 0.45, -0.45, 0.45][i], py = [0.6, 0.6, -0.6, -0.6][i]; const [a, b] = pares[i]; a.position.set(-1.5 + (px - 0.25) * s, Y[i] * 0.6 * (1 - s) + py * s, 0); b.position.set(1.5 + (px + 0.25) * s, Y[i] * 0.6 * (1 - s) + py * s, 0); }
          rN.forEach((r, i) => { r.visible = s > 0.9; r.position.set(i ? 1.75 : -1.75, -2.2, 0); });
        }
        if (passo === 5) {
          const c = t % 7, junta2 = suave(limitar(c / 1.5)), troca = c > 3; ponta(troca);
          poe(0, -1 + 0.62 * junta2, 0, 0, 0.17); poe(1, 1 - 0.62 * junta2, 0, 0, 0.17); // par grande no centro
          // no homólogo azul, a cromátide recombinante fica voltada para o rosa
          const [a1, b1] = pares[1]; const x1 = a1.position.x; a1.position.x = b1.position.x; b1.position.x = x1;
          poe(2, 0, 9, 0, 0.11); poe(3, 0, 9, 0, 0.11); cels[0].visible = false;
          const inc = junta2 * 0.2 * (c > 2 && c < 4 ? 1.6 : 0.4); pares[0][1].rotation.z = -inc; pares[1][1].rotation.z = inc;
          pares.slice(0, 2).flat().forEach((p) => p.scale.setScalar(1.7));
        }
        if (passo === 6) {
          const s = suave(limitar((t - 0.8) / 2.6)), d = suave(limitar((t - 2.8) / 1.2)); cels[1].visible = d > 0;
          cels[0].position.x = -1.8 * d; cels[1].position.x = 1.8 * d; cels[0].scale.setScalar(1 - 0.34 * d); cels[1].scale.setScalar(1 - 0.34 * d);
          poe(0, -0.42 - 1.38 * s, 0.75, 0, 0.11); poe(1, 0.42 + 1.38 * s, 0.75, 0, 0.11); poe(3, -0.42 - 1.38 * s, -0.75, 0, 0.11); poe(2, 0.42 + 1.38 * s, -0.75, 0, 0.11);
          rN.forEach((r) => (r.visible = false)); [0, 1].forEach((i) => { rH[i].visible = d > 0.9; rH[i].position.set(i ? 1.8 : -1.8, -2.2, 0); });
        }
        if (passo === 7) {
          const s = suave(limitar((t - 0.6) / 2.4)); cels.forEach((c, i) => { c.visible = true; c.scale.setScalar(0.66 - 0.14 * s); c.position.set(i < 2 ? -1.8 : 1.8, (i % 2 ? -1 : 1) * 1.45 * s, 0); });
          const col = [-1.8, 1.8, 1.8, -1.8], lx = [-0.35, -0.35, 0.35, 0.35];
          for (let i = 0; i < 4; i++) { const [a, b] = pares[i]; a.position.set(col[i] + lx[i] - 0.14 * (1 - s), 1.45 * s, 0); b.position.set(col[i] + lx[i] + 0.14 * (1 - s), -1.45 * s, 0); a.scale.setScalar(0.68); b.scale.setScalar(0.68); }
          rH.forEach((r, i) => { r.visible = s > 0.9; r.position.set((i < 2 ? -1 : 1) * 3.0, (i % 2 ? -1 : 1) * 2.75, 0.4); });
        }
      },
    };
  },
});
