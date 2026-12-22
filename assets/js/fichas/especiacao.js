// Ficha interativa: especiação alopátrica em uma população de besouros
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  besouro: { nome: "Besouros", texto: "Todos começam na mesma espécie. Os indivíduos cruzam entre si e trocam genes." },
  rio: { nome: "Rio", texto: "Barreira geográfica. Impede o cruzamento entre os dois lados e interrompe o fluxo gênico." },
  esquerda: { nome: "Margem com mata", curto: "Mata", texto: "Ambiente verde. Aqui os besouros verdes são menos vistos pelos predadores." },
  direita: { nome: "Margem com areia", curto: "Areia", texto: "Ambiente seco e alaranjado. Aqui os besouros alaranjados são menos vistos." },
};
const PASSOS = [
  { titulo: "Uma espécie pode virar duas?", texto: "Este é um modelo de especiação alopátrica. Toque nos besouros e no rio, e depois siga as etapas.", cam: [0, 7.2, 12.5], olhar: [0, 0, 0] },
  { titulo: "1. Uma só população", texto: "Todos cruzam livremente. Os genes circulam por toda a população: há fluxo gênico.", cam: [0, 6.8, 11.8], olhar: [0, 0, 0] },
  { titulo: "2. Surge a barreira", texto: "Um rio muda de curso e separa a população. Nenhum besouro atravessa: o fluxo gênico para.", cam: [0, 7, 12], olhar: [0, 0, 0] },
  { titulo: "3. Mutações diferentes", texto: "Em cada margem surgem mutações ao acaso. A que aparece de um lado não chega ao outro.", cam: [0, 6.8, 11.8], olhar: [0, 0, 0] },
  { titulo: "4. Seleção em cada lado", texto: "Os ambientes são diferentes, e a seleção também. Ao longo de muitas gerações, os dois grupos ficam cada vez mais distintos.", cam: [0, 6.8, 11.8], olhar: [0, 0, 0] },
  { titulo: "5. O reencontro", texto: "O rio seca e eles se encontram, mas não geram descendentes férteis. Há isolamento reprodutivo: são duas espécies.", cam: [0, 6.6, 11.4], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["besouro", "rio", "esquerda", "direita"],
  passos: PASSOS,
  rotuloComecar: "Ver a população ›",
  distMin: 3, distMax: 34,
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z = 0, alt = 0.42) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    // terreno
    const LX = 5, LZ = 3.1;
    const lado = (s, cor, chave) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(LX, 0.5, LZ * 2), mat(cor)); m.position.set(s * LX / 2, -0.27, 0); cena.add(marcar(m, chave)); return m;
    };
    lado(-1, 0x8fcf7a, "esquerda"); lado(1, 0xeac083, "direita");
    const mF = mat(0x2f8f4e), mP = mat(0xb98a5a), mC = mat(0x8a5a2a);
    for (let i = 0; i < 12; i++) {                                // mata
      const g = new THREE.Group(), x = -4.6 + (i % 6) * 0.72, z = i < 6 ? -2.7 : 2.75; g.position.set(x, 0, z);
      if (i < 6) { g.add(tubo([0, 0, 0], [0, 0.6, 0], 0.07, mC)); const c = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.1, 10), mF); c.position.y = 1.05; g.add(c); }
      else for (let k = 0; k < 4; k++) g.add(tubo([0, 0, 0], [Math.cos(k * 1.6) * 0.18, 0.35, Math.sin(k * 1.6) * 0.12], 0.028, mF));
      cena.add(marcar(g, "esquerda"));
    }
    for (let i = 0; i < 11; i++) {                                // areia com pedras
      const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16 + (i % 3) * 0.1, 0), mat(i % 2 ? 0xb98a5a : 0xcf9d63, { flatShading: true }));
      p.position.set(1.1 + (i % 6) * 0.72, 0.06, i < 6 ? -2.65 : 2.7); p.scale.y = 0.75; cena.add(marcar(p, "direita"));
    }
    // rio
    const curva = new THREE.CatmullRomCurve3([[-0.1, -3.1], [0.35, -1.8], [-0.3, -0.4], [0.3, 1.1], [-0.15, 2.3], [0.05, 3.1]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const N = 60, larg = 0.95, v = [], idx = [];
    for (let i = 0; i <= N; i++) { const p = curva.getPoint(i / N); v.push(p.x - larg, 0, p.z, p.x + larg, 0, p.z); if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const gRio = new THREE.BufferGeometry(); gRio.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); gRio.setIndex(idx); gRio.computeVertexNormals();
    const rio = new THREE.Group(); cena.add(marcar(rio, "rio"));
    rio.add(new THREE.Mesh(gRio, mat(0x3f9be8, { side: THREE.DoubleSide })));
    const ondas = Array.from({ length: 12 }, () => { const o = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.34, 4, 8), mat(0xd6eeff)); o.rotation.x = Math.PI / 2; rio.add(o); return o; });

    // besouro voltado para +z
    const PRETO = mat(0x1c1a22);
    function besouro() {
      const g = new THREE.Group(), pele = mat(0x8a6bd8), mancha = mat(0x1c1a22);
      const el = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), pele); el.scale.set(0.95, 0.72, 1.2); el.position.y = 0.2; g.add(el);
      const torax = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), PRETO); torax.scale.set(1.05, 0.75, 0.75); torax.position.set(0, 0.19, 0.34); g.add(torax);
      const cab = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), PRETO); cab.position.set(0, 0.18, 0.52); g.add(cab);
      g.add(tubo([0, 0.415, -0.24], [0, 0.415, 0.2], 0.012, PRETO));
      [-1, 1].forEach((s) => {
        [-0.18, 0.05, 0.28].forEach((z) => g.add(tubo([s * 0.2, 0.16, z], [s * 0.46, 0.02, z + (z - 0.05) * 0.5], 0.022, PRETO)));
        g.add(tubo([s * 0.05, 0.22, 0.6], [s * 0.16, 0.32, 0.78], 0.014, PRETO));
      });
      const pintas = [[-0.14, -0.1], [0.14, -0.1], [-0.13, 0.13], [0.13, 0.13]].map(([x, z]) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), mancha); p.position.set(x, 0.385 - Math.abs(z) * 0.08, z); p.scale.y = 0.5; g.add(p); return p; });
      const chifre = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.34, 12), PRETO); chifre.position.set(0, 0.36, 0.6); chifre.rotation.x = 0.7; g.add(chifre);
      cena.add(marcar(g, "besouro"));
      return { g, pele, pintas, chifre };
    }
    const BASE = new THREE.Color(0x8a6bd8), VERDE = new THREE.Color(0x1f8a4c), LAR = new THREE.Color(0xe0701a);
    const CASA = [[-3.9, -1.3], [-2.5, -1.6], [-3.3, 0.1], [-1.9, 0.3], [-3.8, 1.5], [-2.3, 1.7], [3.9, -1.4], [2.4, -1.5], [3.3, 0.0], [1.9, 0.2], [3.8, 1.5], [2.3, 1.7]];
    const MUT = [2, 5, 8, 11];                                     // onde surgem as primeiras mutações
    const bs = CASA.map(([x, z], i) => ({ ...besouro(), x, z, i, s: x < 0 ? -1 : 1, px: x, pz: z, ang: i }));

    const rF = R("fluxo gênico", "#3815E8", 0, 1.7), rB = R("barreira geográfica", "#1f6fc0", 0, 1.7), rM = R("mutações ao acaso", "#E07A00", 0, 1.7);
    const rE = R("espécie A", "#1C8D70", -2.9, 1.75), rD = R("espécie B", "#C2550A", 2.9, 1.75);
    const rS = R("seleção", "#1C8D70", -2.9, 1.7), rS2 = R("seleção", "#C2550A", 2.9, 1.7), rX = R("sem descendentes férteis", "#D8283A", 0, 2.55, 0, 0.44);

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        const agua = passo === 2 ? suave(limitar((T - 0.6) / 2)) : passo === 3 || passo === 4 ? 1 : passo === 5 ? 1 - suave(limitar((T - 0.5) / 1.8)) : 0;
        rio.visible = agua > 0.02; rio.scale.x = Math.max(0.01, agua); rio.position.y = 0.0 + 0.02 * agua;
        ondas.forEach((o, i) => { const p = curva.getPoint((i / 12 + T * 0.07) % 1); o.position.set(p.x + Math.sin(i * 4) * 0.5, 0.02, p.z); });
        const dif = passo === 4 ? suave(limitar((T - 0.8) / 4)) : passo === 5 ? 1 : 0;
        bs.forEach((b) => {
          // destino: na população única os besouros passeiam pelo terreno todo
          let ax, az;
          if (passo <= 1) { const a = T * 0.35 + b.i * 0.9; ax = Math.sin(a) * (1.6 + (b.i % 4) * 0.8); az = Math.sin(a * 1.7 + b.i) * 1.8; }
          else { ax = b.x + Math.sin(T * 0.7 + b.i * 2) * 0.32; az = b.z + Math.cos(T * 0.6 + b.i) * 0.28; }
          if (passo === 5 && T > 2.2 && (b.i === 3 || b.i === 9)) { ax = b.s * 0.62; az = 0.5; }
          const dx = ax - b.px, dz = az - b.pz, d = Math.hypot(dx, dz), v = Math.min(1, dt * (passo === 2 ? 3.2 : 1.8));
          b.px += dx * v; b.pz += dz * v;
          if (d > 0.04) { const alvo = Math.atan2(dx, dz); let q = alvo - b.ang; q = Math.atan2(Math.sin(q), Math.cos(q)); b.ang += q * Math.min(1, dt * 4); }
          b.g.position.set(b.px, 0, b.pz); b.g.rotation.y = b.ang; b.g.scale.setScalar(1.25);
          // aparência
          const mut = passo === 3 && MUT.includes(b.i) ? suave(limitar((T - 0.8 - MUT.indexOf(b.i) * 0.5) / 1)) : passo === 4 && MUT.includes(b.i) ? 1 : 0;
          const k = Math.max(mut, dif);
          b.pele.color.lerpColors(BASE, b.s < 0 ? VERDE : LAR, k);
          b.pintas.forEach((p) => { p.visible = b.s > 0 && k > 0.05; p.scale.set(k + 0.01, 0.5 * k + 0.01, k + 0.01); });
          b.chifre.visible = b.s < 0 && dif > 0.05; b.chifre.scale.setScalar(Math.max(0.01, dif));
        });
        rF.visible = passo === 1; rB.visible = passo === 2 && T > 1.8; rM.visible = passo === 3 && T > 0.8;
        rS.visible = rS2.visible = passo === 4; rE.visible = rD.visible = passo === 5; rX.visible = passo === 5 && T > 3;
      },
    };
  },
});
