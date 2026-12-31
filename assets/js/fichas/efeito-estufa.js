// Ficha interativa: efeito estufa natural e intensificado
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, cilindro, caixa, grupo, nome, ale, painel } from "./formas.js";
import { arvore, solBola } from "./natureza.js";

const PARTES = {
  sol: { nome: "Sol", texto: "Emite principalmente luz visível, que atravessa a atmosfera com facilidade." },
  terra: { nome: "Superfície da Terra", curto: "Terra", texto: "Absorve a luz, aquece e emite radiação infravermelha, que é calor." },
  atmosfera: { nome: "Atmosfera", texto: "Camada fina de gases. Aqui ela aparece muito mais grossa que na realidade." },
  gas: { nome: "Gases de efeito estufa", curto: "Gases", texto: "CO₂, metano, óxido nitroso e vapor de água absorvem infravermelho e o reemitem em todas as direções." },
  gelo: { nome: "Gelo", texto: "Reflete muita luz. Quando derrete, a superfície escura absorve mais calor, e o aquecimento aumenta." },
};
const V = { cam: [0, 1.2, 8.8], olhar: [0.2, 0, 0] };
const PASSOS = [
  { titulo: "O cobertor da Terra", texto: "Gire o planeta e toque nas partes. Os tamanhos e as distâncias não estão em escala.", ...V },
  { titulo: "1. A luz chega e aquece", texto: "A luz do Sol atravessa a atmosfera e aquece a superfície. Parte dela é refletida pelas nuvens e pelo gelo.", ...V },
  { titulo: "2. Sem gases de efeito estufa", texto: "Todo o calor emitido pela superfície escaparia para o espaço. A temperatura média seria de cerca de −18 °C.", ...V },
  { titulo: "3. Efeito estufa natural", texto: "Os gases absorvem parte do calor e o devolvem em todas as direções, inclusive para baixo. A média fica perto de 15 °C, e a vida é possível.", ...V },
  { titulo: "4. Efeito intensificado", texto: "Combustíveis fósseis e desmatamento aumentam os gases. Mais calor fica retido. Em 2025, a Terra ficou 1,44 °C acima da média de 1850 a 1900.", ...V },
  { titulo: "5. O gelo diminui", texto: "Com menos gelo, menos luz é refletida, e o planeta aquece ainda mais. O gelo derretido dos continentes eleva o nível do mar.", cam: [0, 4.2, 6.6], olhar: [0, 0.7, 0] },
  { titulo: "6. Como frear", texto: "Mitigar é atacar a causa: energia limpa, fim do desmatamento e restauração de florestas. No Brasil, o desmatamento é a maior fonte de emissões.", ...V },
];
iniciarFicha({
  partes: PARTES, chips: ["sol", "terra", "atmosfera", "gas", "gelo"], passos: PASSOS, envolventes: ["atmosfera", "terra"],
  rotuloComecar: "Seguir a luz ›", girarNoInicio: false, distMin: 4, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const g = grupo(cena), R = 1.55, RA = 2.35, pl = grupo(g); pl.rotation.z = 0.3;
    // continentes estilizados pintados em uma textura
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"); x.fillStyle = "#2c8fd8"; x.fillRect(0, 0, 1024, 512); x.fillStyle = "#4fae5a"; const pol = (p) => { x.beginPath(); p.forEach(([lo, la], i) => { const X = (lo + 180) / 360 * 1024, Y = (90 - la) / 180 * 512; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); };
    pol([[-165, 65], [-125, 70], [-85, 72], [-60, 55], [-68, 45], [-80, 32], [-82, 26], [-97, 26], [-95, 17], [-84, 10], [-78, 8], [-105, 20], [-117, 33], [-125, 48], [-150, 59]]); pol([[-78, 8], [-62, 11], [-50, 1], [-35, -6], [-39, -17], [-48, -27], [-58, -38], [-66, -52], [-73, -52], [-71, -20], [-81, -5]]); pol([[-16, 15], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -10], [35, -25], [20, -35], [12, -17], [9, 4], [-8, 5]]); pol([[-9, 37], [-9, 43], [0, 48], [8, 58], [25, 71], [70, 73], [110, 76], [170, 68], [160, 60], [140, 54], [122, 38], [120, 24], [107, 11], [103, 2], [98, 15], [88, 22], [78, 8], [72, 20], [58, 25], [45, 13], [35, 32], [27, 38], [12, 38], [5, 43]]); pol([[114, -22], [130, -12], [142, -11], [153, -27], [148, -38], [132, -32], [115, -34]]); pol([[-50, 60], [-22, 70], [-20, 82], [-60, 82], [-55, 70]]);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const mT = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }); const terra = new THREE.Mesh(new THREE.SphereGeometry(R, 56, 36), mT); pl.add(marcar(terra, "terra"));
    const calota = (s, ang) => { const m = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 40, 12, 0, Math.PI * 2, 0, ang), mat(0xffffff, { roughness: 0.6 })); if (s < 0) m.rotation.x = Math.PI; pl.add(marcar(m, "gelo")); return m; }; const N = calota(1, 0.42), Np = calota(1, 0.24), Sg = calota(-1, 0.42), Sp = calota(-1, 0.34);
    const mAt = new THREE.MeshStandardMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }); g.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(RA, 48, 30), mAt), "atmosfera"));
    const sol = solBola(0.75); sol.position.set(-4.3, 1.6, 0.6); g.add(marcar(sol, "sol"));
    const dir = (i, n) => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); };
    const gases = Array.from({ length: 110 }, (_, i) => { const m = new THREE.Group(), v = dir((i * 37) % 110, 110).multiplyScalar(R + 0.35 + ale(i) * 0.4); m.add(esfera(0.04, mat(0x33343c), [0, 0, 0], [1, 1, 1], 8), esfera(0.032, mat(0xe0342a), [0.06, 0, 0], [1, 1, 1], 8), esfera(0.032, mat(0xe0342a), [-0.06, 0, 0], [1, 1, 1], 8)); m.position.copy(v); m.rotation.set(i, i * 2, 0); g.add(marcar(m, "gas")); return m; });
    // raios de luz e de calor (bolinhas que caminham)
    const mL = new THREE.MeshBasicMaterial({ color: 0xffb800 }), mC = new THREE.MeshBasicMaterial({ color: 0xff3a1e }), S = sol.position.clone(); const luz = Array.from({ length: 42 }, (_, i) => { const m = esfera(0.045, mL, [0, 0, 0], [1, 1, 1], 8); g.add(m); const k = i % 7, a = (k / 7 - 0.5) * 1.9, alvo = new THREE.Vector3(-Math.cos(a) * 0.93, Math.sin(a), 0.36 + 0.12 * (k % 3)).normalize().multiplyScalar(R); return { m, alvo, f: Math.floor(i / 7) / 6 + k * 0.05, volta: k === 6 }; });
    const calor = Array.from({ length: 84 }, (_, i) => { const m = esfera(0.05, mC, [0, 0, 0], [1, 1, 1], 8); g.add(m); const v = dir((i * 29) % 84, 84); v.z = Math.abs(v.z) * 0.8 + 0.1; v.normalize(); return { m, v, f: ale(i, 3), s: ale(i, 7) }; });
    const P = painel(g, [0, -2.75, 0.6], "#3815E8", 0.44), rL = nome(g, "luz", [-3.0, 0.55, 1], "#8A6700", 0.36), rC = nome(g, "calor (infravermelho)", [2.5, 2.3, 0.8], "#B4300A", 0.34), rG = nome(g, "mais CO₂, CH₄ e N₂O", [1.9, -2.05, 1.2], "#33343C", 0.32);
    // soluções
    const sl = grupo(g); const por = (o, la, lo, e) => { const v = new THREE.Vector3().setFromSphericalCoords(R * 0.99, Math.PI / 2 - la, lo); o.position.copy(v); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); o.scale.setScalar(e); sl.add(o); return o; }; const pas = []; [[0.75, -0.5], [0.95, 0.35], [0.3, 1.0]].forEach(([a, b]) => { const t = new THREE.Group(), h = new THREE.Group(); t.add(cilindro(0.03, 0.06, 1.2, mat(0xffffff), [0, 0.6, 0], 12)); for (let i = 0; i < 3; i++) { const p = new THREE.Group(); p.add(caixa(0.07, 0.6, 0.025, mat(CORES.menta), [0, 0.32, 0])); p.rotation.z = i * Math.PI * 2 / 3; h.add(p); } h.position.set(0, 1.2, 0.08); t.add(h); pas.push(h); por(t, a, b, 0.62); }); [[0.1, -0.35], [0.0, 0.1], [-0.25, -0.15], [-0.35, 0.35], [0.3, 0.1], [-0.05, 0.6], [-0.55, 0]].forEach(([a, b]) => por(arvore(mat, { alt: 1, copa: 0.5 }), a, b, 0.42));
    const TM = [15, 15, -18, 15, 16.4, 16.4, 16.4];
    return {
      animar(dt, passo, t) {
        const T = performance.now() / 1000; pl.rotation.y = passo === 5 ? 0.9 + T * 0.03 : 0.9 + T * 0.06; const nG = passo === 2 ? 0 : passo >= 4 ? (passo === 4 ? 38 + 72 * suave(limitar(t / 4)) : passo === 6 ? 110 - 50 * suave(limitar((t - 2) / 6)) : 110) : 38; gases.forEach((m, i) => { m.visible = i < nG; m.rotation.z += dt * 0.5; }); const q = passo === 4 ? suave(limitar(t / 4)) : passo > 4 ? 1 : 0; mAt.color.setHex(0x9fd6ff).lerp(new THREE.Color(0xffa07a), q * 0.7); mAt.opacity = passo === 2 ? 0.05 : 0.16 + 0.06 * q;
        const vL = passo === 1 || passo === 3 || passo === 4 || passo === 0; luz.forEach(({ m, alvo, f, volta }) => { m.visible = vL; const u = (f + T * 0.16) % 1; if (volta && u > 0.7) { const w = (u - 0.7) / 0.3; m.position.copy(alvo).multiplyScalar(1 + w * 1.1); } else m.position.copy(S).lerp(alvo, volta ? u / 0.7 : u); });
        const ret = passo === 2 ? 0 : passo === 3 ? 0.45 : 0.8, vC = passo >= 2 && passo <= 4; calor.forEach(({ m, v, f, s }) => { m.visible = vC; const u = (f + T * 0.16) % 1; let r; if (s < ret) r = u < 0.5 ? R + (RA - 0.25 - R) * (u / 0.5) : RA - 0.25 - (RA - 0.25 - R) * ((u - 0.5) / 0.5); else r = R + 2.1 * u; m.position.copy(v).multiplyScalar(r); m.scale.setScalar(s < ret ? 1.1 : 1.1 - 0.6 * u); });
        const gl = passo === 5 ? suave(limitar(t / 5)) : passo === 6 ? 1 : 0; N.visible = gl < 0.99; Sg.visible = gl < 0.99; N.scale.setScalar(1 - 0.02 * gl); Sg.scale.setScalar(1 - 0.02 * gl); Np.scale.setScalar(1.002); Sp.scale.setScalar(1.002);
        sl.visible = passo === 6; pas.forEach((h) => (h.rotation.z = T * 2)); if (passo === 2) P.texto("média: −18 °C"); else if (passo === 3) P.texto("média: cerca de 15 °C"); else if (passo === 4) P.texto("2025: +1,44 °C"); P.ver(passo >= 2 && passo <= 4); rL.visible = passo === 1; rC.visible = passo === 2 || passo === 3; rG.visible = passo === 4;
      },
    };
  },
});
