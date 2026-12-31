// Ficha interativa: flexão e extensão do cotovelo, articulação e sarcômero
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, grupo, nome, cilindro, caixa, tubinho } from "./formas.js";

const PARTES = {
  escapula: { nome: "Escápula", texto: "Osso plano das costas, onde começam o bíceps e parte do tríceps." },
  umero: { nome: "Úmero", texto: "O osso do braço, entre o ombro e o cotovelo." },
  radio: { nome: "Rádio", texto: "Osso do antebraço, do lado do polegar. O bíceps se prende nele." },
  ulna: { nome: "Ulna", texto: "Osso do antebraço, do lado do dedo mínimo. Forma a ponta do cotovelo, onde o tríceps se prende." },
  biceps: { nome: "Bíceps", texto: "Fica na frente do braço. Quando contrai, puxa o antebraço e dobra o cotovelo." },
  triceps: { nome: "Tríceps", texto: "Fica atrás do braço. Quando contrai, estica o cotovelo. É o antagonista do bíceps." },
  tendao: { nome: "Tendões", texto: "Prendem o músculo ao osso e transmitem a força." },
  cartilagem: { nome: "Cartilagem articular", texto: "Cobre a ponta dos ossos e reduz o atrito." },
  capsula: { nome: "Cápsula com líquido sinovial", texto: "O líquido sinovial lubrifica e nutre a cartilagem." },
  ligamento: { nome: "Ligamento", texto: "Une osso a osso e dá estabilidade à articulação." },
  discoZ: { nome: "Linha Z", texto: "Marca os limites do sarcômero. Nela se prendem os filamentos de actina." },
  actina: { nome: "Actina", texto: "Filamento fino. Desliza sobre a miosina na contração, sem encurtar." },
  miosina: { nome: "Miosina", texto: "Filamento grosso, com cabeças que puxam a actina, com energia do ATP." },
};
const PASSOS = [
  { titulo: "Um braço visto de lado", texto: "Toque nos ossos, nos músculos e nos tendões. A frente do braço está à direita da tela.", cam: [0.9, 0.3, 8.6], olhar: [0.7, 0.3, 0] },
  { titulo: "1. Dobrar: flexão", texto: "O bíceps contrai: fica mais curto e mais grosso e puxa o rádio. O tríceps relaxa e é esticado.", cam: [0.9, 0.3, 8.6], olhar: [0.7, 0.3, 0] },
  { titulo: "2. Esticar: extensão", texto: "Agora o tríceps contrai e puxa a ulna. O bíceps relaxa. O músculo só puxa, por isso é preciso uma dupla.", cam: [0.9, 0.3, 8.6], olhar: [0.7, 0.3, 0] },
  { titulo: "3. A articulação", texto: "O cotovelo é uma articulação sinovial: cartilagem nas pontas dos ossos, líquido que lubrifica e ligamentos que unem osso a osso.", cam: [0.8, 0.0, 3.6], olhar: [0.1, -0.35, 0] },
  { titulo: "4. Dentro do músculo", texto: "No sarcômero, a miosina (roxa) puxa a actina (menta) para o centro. As linhas Z se aproximam. Os filamentos deslizam, mas não encurtam.", cam: [0, 1, 7.4], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["escapula", "umero", "radio", "ulna", "biceps", "triceps", "tendao"], passos: PASSOS, envolventes: ["capsula"],
  rotuloComecar: "Dobrar o braço ›", girarNoInicio: false, distMin: 2.2, distMax: 22,
  construir({ THREE, cena, mat, marcar }) {
    const br = grupo(cena), sar = grupo(cena), osso = () => mat(0xf5ecd6), V = THREE.Vector3, Y = new V(0, 1, 0);
    // ossos do braço
    br.add(marcar(tuboVar([[0, 2.55, 0], [0, 2.3, 0], [0, 1.2, 0], [0, 0.1, 0], [0, -0.35, 0]], (u) => 0.13 + 0.17 * Math.exp(-Math.pow(u * 9, 2)) + 0.1 * Math.exp(-Math.pow((1 - u) * 8, 2)), osso(), 50, 22), "umero"), marcar(esfera(0.31, osso(), [0.02, 2.55, 0]), "umero"));
    const tro = cilindro(0.21, 0.21, 0.62, osso(), [0, -0.38, 0]); tro.rotation.x = Math.PI / 2; br.add(marcar(tro, "umero"));
    const esc = new THREE.Shape(); esc.moveTo(0, 0); esc.lineTo(-0.35, 0.5); esc.lineTo(-1.25, 0.35); esc.lineTo(-0.75, -1.4); esc.lineTo(-0.1, -0.3); const em = new THREE.Mesh(new THREE.ExtrudeGeometry(esc, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.04 }), osso()); em.position.set(-0.3, 2.6, -0.05); br.add(marcar(em, "escapula"));
    br.add(marcar(tubinho([[-0.5, 2.95, 0], [-0.1, 3.05, 0.05], [0.3, 2.92, 0.05]], 0.1, osso(), false, 20), "escapula"));
    // antebraço, gira no cotovelo
    const ante = grupo(br); ante.position.set(0, -0.38, 0);
    ante.add(marcar(tuboVar([[0.06, -0.3, 0.17], [0.08, -1.2, 0.17], [0.03, -2.25, 0.15]], (u) => 0.09 + 0.07 * Math.exp(-Math.pow(u * 9, 2)) + 0.07 * u * u * u, osso(), 40, 18), "radio"));
    ante.add(marcar(tuboVar([[-0.3, 0.24, -0.1], [-0.32, -0.05, -0.1], [-0.08, -0.36, -0.12], [-0.05, -1.2, -0.15], [0, -2.25, -0.13]], (u) => 0.16 - 0.08 * u, osso(), 50, 18), "ulna"));
    const mao = grupo(ante); mao.add(caixa(0.2, 0.55, 0.5, osso(), [0.03, -2.65, 0])); [-0.2, -0.07, 0.06, 0.19].forEach((z, i) => mao.add(tubinho([[0.03, -2.9, z], [0.1, -3.2, z], [0.2, -3.45 - (i === 1 || i === 2 ? 0.08 : 0), z]], 0.055, osso(), false, 10))); mao.add(tubinho([[0.08, -2.5, 0.25], [0.3, -2.75, 0.4], [0.35, -2.95, 0.4]], 0.06, osso(), false, 10)); marcar(mao, "radio");
    // músculo entre dois pontos móveis
    const musculo = (id, L0, esp) => { const g = grupo(br); const ventre = new THREE.Mesh(new THREE.SphereGeometry(1, 34, 24), mat(0xc4353c)); g.add(marcar(ventre, id)); const t = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1, 12), mat(0xf4f0ff)); g.add(marcar(m, "tendao")); return m; });
      return { ventre, por(a, b, forca) { const d = b.clone().sub(a), L = d.length(), n = d.clone().normalize(); g.position.copy(a).add(b).multiplyScalar(0.5); g.quaternion.setFromUnitVectors(Y, n); const ten = 0.36, h = L / 2 - ten, w = esp * Math.sqrt((L0 / 2 - ten) / h); ventre.scale.set(w, h + 0.08, w); t.forEach((m, i) => { m.position.y = (i ? 1 : -1) * (L / 2 - ten / 2); m.scale.y = ten + 0.1; }); ventre.material.color.setHex(0xe8a0a4).lerp(new THREE.Color(0xc01820), forca); } }; };
    const bi = musculo("biceps", 2.9, 0.27), tri = musculo("triceps", 2.8, 0.27); const pB = new V(), pT = new V();
    // cápsula, cartilagem, ligamento
    const art = grupo(br); art.position.set(0, -0.38, 0); const caps = esfera(0.58, mat(0x9fd8ff, { transparent: true, opacity: 0.25, depthWrite: false }), [-0.05, 0, 0], [1, 0.95, 0.95]); art.add(marcar(caps, "capsula")); const cart = cilindro(0.235, 0.235, 0.56, mat(0x7fc8ff), [0, 0, 0]); cart.rotation.x = Math.PI / 2; art.add(marcar(cart, "cartilagem"));
    const lig = tubinho([[0, 0.35, 0.33], [0.02, 0, 0.4], [0.06, -0.35, 0.33]], 0.05, mat(CORES.laranja), false, 20); art.add(marcar(lig, "ligamento")); const rA = [nome(art, "cartilagem", [1.0, 0.25, 0.4], "#2C7BD6", 0.17), nome(art, "ligamento", [1.0, -0.12, 0.4], "#B05F00", 0.17), nome(art, "líquido sinovial", [-0.95, 0.42, 0.4], "#1C8D70", 0.17)];
    const R = [nome(br, "bíceps contrai", [1.75, 1.6, 0.4], "#A3202A", 0.34), nome(br, "tríceps contrai", [-1.55, 0.3, 0.4], "#A3202A", 0.34)];
    // sarcômero
    const zs = [-1, 1].map((s) => { const g = grupo(sar); g.add(marcar(caixa(0.1, 2.5, 1.7, mat(CORES.verde)), "discoZ")); for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { const m = cilindro(0.045, 0.045, 1.75, mat(CORES.menta), [-s * 0.875, y * 0.78 + (z % 2 ? 0.18 : -0.18), z * 0.55], 12); m.rotation.z = Math.PI / 2; g.add(marcar(m, "actina")); const h = []; for (let k = 0; k < 9; k++) { const b = esfera(0.065, mat(0x22c98d), [-s * (0.15 + k * 0.19), y * 0.78 + (z % 2 ? 0.18 : -0.18), z * 0.55], [1, 1, 1], 10); g.add(marcar(b, "actina")); h.push(b); } } return g; });
    const cab = []; for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { const yy = y * 0.78 + (z % 2 ? -0.17 : 0.17); const m = cilindro(0.09, 0.09, 2.6, mat(CORES.roxo), [0, yy, z * 0.55], 14); m.rotation.z = Math.PI / 2; sar.add(marcar(m, "miosina")); for (let k = 0; k < 8; k++) { const x = (k < 4 ? -1 : 1) * (0.4 + (k % 4) * 0.27); const h = grupo(sar); h.position.set(x, yy, z * 0.55); const d = z % 2 ? 1 : -1; h.add(cilindro(0.028, 0.028, 0.2, mat(0x7a5cff), [0, d * 0.13, 0], 8), esfera(0.065, mat(0x7a5cff), [0, d * 0.24, 0], [1, 1, 1], 10)); h.userData = { x, d }; cab.push(marcar(h, "miosina")); } }
    const rS = [nome(sar, "relaxado", [0, 1.95, 0.6], "#1C8D70", 0.4), nome(sar, "contraído", [0, 1.95, 0.6], "#A3202A", 0.4)]; const sz = [-1, 1].map(() => nome(sar, "linha Z", [0, -1.65, 0.6], "#141414", 0.3));
    return {
      animar(dt, passo, t) {
        br.visible = passo < 4; sar.visible = passo === 4;
        let a = 0.9; const c = t % 5; if (passo === 1) a = 0.25 + 2.0 * suave(limitar(c / 2.4)); if (passo === 2) a = 2.25 - 2.0 * suave(limitar(c / 2.4)); if (passo === 3) a = 1.2 + 0.5 * Math.sin(t); if (passo === 0) a = 1.0 + 0.35 * Math.sin(t * 0.8);
        ante.rotation.z = a; ante.updateMatrix(); pB.set(0.12, -0.72, 0.12).applyMatrix4(ante.matrix); pT.set(-0.42, 0.26, -0.08).applyMatrix4(ante.matrix);
        bi.por(new V(0.33, 2.42, 0.1), pB, passo === 1 ? 1 : passo === 0 ? 0.55 : 0); tri.por(new V(-0.34, 2.3, -0.05), pT, passo === 2 ? 1 : passo === 0 ? 0.55 : 0);
        art.visible = passo === 3; R[0].visible = passo === 1; R[1].visible = passo === 2; rA.forEach((r) => (r.visible = passo === 3));
        if (passo === 4) { const q = 0.5 - 0.5 * Math.cos(t * 0.9), L = 2.55 - 0.72 * q; zs.forEach((g, i) => { g.position.x = (i ? 1 : -1) * L; sz[i].position.x = g.position.x; }); const puxa = Math.sin(t * 0.9) > 0; cab.forEach((h, i) => { h.rotation.z = Math.sign(h.userData.x) * h.userData.d * (puxa ? 0.55 * Math.sin(t * 9 + i) : -0.25); }); rS[0].visible = q < 0.35; rS[1].visible = q > 0.65; }
      },
    };
  },
});
