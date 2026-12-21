// Ficha interativa: minhoca (anéis), caramujo (pé e concha), inseto e metamorfose completa, estrela-do-mar (pés ambulacrais)
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  minhoca: { nome: "Minhoca (anelídeo)", curto: "Minhoca", texto: "Corpo dividido em anéis. Respira pela pele úmida e se move contraindo e alongando os segmentos." },
  clitelo: { nome: "Clitelo", texto: "Anel mais grosso que forma o casulo onde os ovos se desenvolvem." },
  caramujo: { nome: "Caramujo (molusco)", curto: "Caramujo", texto: "Corpo mole, pé musculoso para deslizar e concha de calcário produzida pelo manto. Tentáculos com olhos na ponta." },
  inseto: { nome: "Inseto (artrópode)", curto: "Inseto", texto: "Cabeça, tórax e abdome, 3 pares de patas articuladas, 1 par de antenas e exoesqueleto de quitina." },
  larva: { nome: "Larva (lagarta)", texto: "Fase que come e cresce, trocando de exoesqueleto várias vezes." },
  pupa: { nome: "Pupa (crisálida)", texto: "Fase em que o corpo da larva é reorganizado no corpo do adulto." },
  estrela: { nome: "Estrela-do-mar (equinodermo)", curto: "Estrela-do-mar", texto: "Marinha, com simetria radial de cinco braços e endoesqueleto de placas calcárias." },
  ambulacral: { nome: "Pés ambulacrais", texto: "Pequenos tubos cheios de água do sistema ambulacral. Esticam e encolhem, prendem-se ao fundo e movem a estrela." },
};

const PASSOS = [
  { titulo: "Quatro invertebrados", texto: "Minhoca, caramujo, inseto e estrela-do-mar. Gire e toque em cada um.", cam: [0, 4, 10.5], olhar: [0, 0.6, 0] },
  { titulo: "1. A minhoca e seus anéis", texto: "Cada anel se contrai e alonga em ondas: a minhoca avança no solo. O clitelo é o anel mais grosso.", cam: [-4.8, 1.8, 3.8], olhar: [-4.8, 0.3, 0] },
  { titulo: "2. O caramujo desliza", texto: "O pé musculoso se contrai em ondas sobre uma camada de muco. A concha protege a massa visceral.", cam: [-1.5, 1.8, 3.8], olhar: [-1.5, 0.6, 0] },
  { titulo: "3. Metamorfose completa", texto: "Ovo, larva, pupa e adulto. A lagarta come e cresce; dentro da pupa o corpo se reorganiza; sai a borboleta.", cam: [2.1, 2.4, 3.6], olhar: [2.1, 1.8, 0] },
  { titulo: "4. A estrela usa os pés ambulacrais", texto: "A água do sistema ambulacral estica e encolhe centenas de pés ambulacrais sob os braços, que movem a estrela devagar.", cam: [5.2, 1.4, 4.5], olhar: [5.2, 0.2, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["minhoca", "caramujo", "inseto", "estrela", "clitelo", "ambulacral"],
  passos: PASSOS,
  rotuloComecar: "Ver em ação ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const chao = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 4), mat(0xb89a6a)); chao.position.y = -0.1; cena.add(chao);

    // MINHOCA
    const minh = new THREE.Group(); minh.position.set(-5, 0.18, 0); cena.add(minh);
    const mMin = mat(0xd98a8a);
    const aneis = Array.from({ length: 22 }, (_, i) => { const cl = i === 7; const a = new THREE.Mesh(new THREE.SphereGeometry(cl ? 0.2 : 0.16, 14, 10), cl ? mat(0xc0566a) : mMin); a.scale.set(0.7, 1, 1); minh.add(marcar(a, cl ? "clitelo" : "minhoca")); return a; });
    const rMin = R("anelídeo", "#C2262B", -5, 1.1, 0);

    // CARAMUJO
    const car = new THREE.Group(); car.position.set(-1.5, 0, 0); cena.add(car);
    const pe = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.3, 8, 16), mat(0xc9b28f)); pe.rotation.z = Math.PI / 2; pe.scale.set(1, 1, 0.6); pe.position.y = 0.15; car.add(marcar(pe, "caramujo"));
    const conchaPts = []; for (let i = 0; i < 200; i++) { const a = i * 0.09, r = 0.05 + i * 0.0032; conchaPts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, i * 0.0012)); }
    const concha = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(conchaPts), 300, 0.12, 10), mat(0x8a5a2a)); concha.position.set(-0.1, 0.8, -0.12); car.add(marcar(concha, "caramujo"));
    const tents = [-1, 1].map((s) => { const t = tubo([0.75, 0.2, s * 0.06], [0.95, 0.65, s * 0.15], 0.03, mat(0xc9b28f)); car.add(marcar(t, "caramujo")); const o = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0x141414)); o.position.set(0.95, 0.67, s * 0.15); car.add(o); return t; });
    const muco = new THREE.Mesh(new THREE.PlaneGeometry(2, 0.3), mat(0xbfe6ff, { transparent: true, opacity: 0.5 })); muco.rotation.x = -Math.PI / 2; muco.position.set(-1.2, 0.02, 0); car.add(muco);
    const rCar = R("molusco", "#8A5A2A", -1.5, 1.8, 0);

    // METAMORFOSE (x = 2)
    const meta = new THREE.Group(); meta.position.set(2, 0, 0); cena.add(meta);
    const galho = tubo([-1.2, 1.9, 0], [1.4, 1.9, 0], 0.06, mat(0x6b4a2f)); meta.add(galho);
    const folha = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 8), mat(0x2fbf71)); folha.scale.set(1.4, 0.08, 0.8); folha.position.set(-0.7, 1.82, 0.2); meta.add(folha);
    const ovos = Array.from({ length: 5 }, (_, i) => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0xf3ead8)); o.position.set(-0.9 + i * 0.1, 1.88, 0.25); meta.add(o); return o; });
    const lag = new THREE.Group(); meta.add(lag);
    const lagSeg = Array.from({ length: 9 }, (_, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mat(i % 2 ? 0x8fd14f : 0xf2b705)); lag.add(marcar(s, "larva")); return s; });
    const pupa = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.35, 6, 12), mat(0x6aa84f)); pupa.position.set(0.8, 1.55, 0); meta.add(marcar(pupa, "pupa"));
    const borb = new THREE.Group(); meta.add(borb);
    const corpoB = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.35, 6, 10), mat(0x141414)); borb.add(marcar(corpoB, "inseto"));
    const asas = [-1, 1].map((s) => { const g = new THREE.Group(); borb.add(g); [[0.3, 0.12, 0.28], [0.22, -0.14, 0.2]].forEach(([x, y, r]) => { const a = new THREE.Mesh(new THREE.CircleGeometry(r, 20), mat(0xff8c2a, { side: THREE.DoubleSide })); a.position.set(s * x, y, 0); g.add(marcar(a, "inseto")); }); return g; });
    [-1, 1].forEach((s) => borb.add(tubo([0, 0.22, 0], [s * 0.12, 0.45, 0.02], 0.01, mat(0x141414))));
    for (let k = 0; k < 3; k++) [-1, 1].forEach((s) => borb.add(tubo([0, 0.05 - k * 0.07, 0], [s * 0.18, -0.05 - k * 0.09, 0.12], 0.01, mat(0x141414))));
    const etapas = ["ovo", "larva", "pupa", "adulto"].map((t, i) => R(t, "#E07A00", 2.1, 2.5, 0, 0.3));
    const rIns = R("artrópode", "#E07A00", 2, 2.9, 0);

    // ESTRELA-DO-MAR
    const est = new THREE.Group(); est.position.set(5.2, 0.12, 0); cena.add(est);
    const mEst = mat(0xe86a3a);
    const centro = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.18, 20), mEst); est.add(marcar(centro, "estrela"));
    const pes = [];
    const bracos = Array.from({ length: 5 }, (_, i) => { const g = new THREE.Group(); g.rotation.y = (i / 5) * Math.PI * 2; est.add(g); const b = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.2, 12), mEst); b.rotation.z = -Math.PI / 2; b.scale.set(1, 1, 0.55); b.position.x = 0.85; g.add(marcar(b, "estrela")); for (let k = 0; k < 6; k++) [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.12, 6), mat(0xffd2b0)); p.position.set(0.35 + k * 0.16, -0.1, s * 0.05); g.add(marcar(p, "ambulacral")); pes.push({ p, k, s }); }); for (let k = 0; k < 4; k++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), mat(0xffe0c8)); e.position.set(0.4 + k * 0.22, 0.09, 0); g.add(e); } return g; });
    const rEst = R("equinodermo", "#E86A3A", 5.2, 1, 0), rPes = R("pés ambulacrais (por baixo)", "#E86A3A", 5.2, 1.1, 0, 0.32);

    return {
      animar(dt, passo, t) {
        rMin.visible = rCar.visible = rIns.visible = rEst.visible = passo === 0;
        // minhoca: onda peristáltica
        const andaM = passo === 1 ? t : t * 0.3;
        let x = 0;
        aneis.forEach((a, i) => { const ph = i * 0.5 - andaM * 4; const sx = 0.7 + 0.35 * Math.sin(ph); const r = 1 - 0.25 * Math.sin(ph); a.scale.set(sx, r, r); x += 0.11 + 0.05 * Math.sin(ph); a.position.set(x - 1.3 + ((andaM * 0.15) % 0.6), 0, Math.sin(i * 0.3 + andaM) * 0.1); });
        // caramujo
        car.position.x = -1.5 + (passo === 2 ? ((t * 0.12) % 0.8) - 0.4 : 0);
        pe.scale.set(1, 1 + (passo === 2 ? 0.05 * Math.sin(t * 6) : 0), 0.6);
        tents.forEach((tt, i) => (tt.rotation.z = Math.sin(t * 2 + i) * 0.1));
        // metamorfose
        const c3 = passo === 3 ? (t % 12) / 12 : 0.99;
        const fase = c3 < 0.15 ? 0 : c3 < 0.45 ? 1 : c3 < 0.7 ? 2 : 3;
        ovos.forEach((o) => (o.visible = passo === 3 && fase === 0));
        lag.visible = passo === 3 && fase === 1;
        const cresce = 0.6 + limitar((c3 - 0.15) / 0.3) * 0.8;
        lagSeg.forEach((s, i) => { s.scale.setScalar(cresce); s.position.set(-0.9 + i * 0.15 * cresce + limitar((c3 - 0.15) / 0.3) * 0.8, 1.98 + Math.abs(Math.sin(i * 0.6 + t * 4)) * 0.06, 0.2); });
        pupa.visible = passo === 3 && fase === 2;
        borb.visible = passo !== 3 || fase === 3;
        const voa = passo === 3 && fase === 3 ? limitar((c3 - 0.7) / 0.3) : 0;
        borb.position.set(passo === 3 ? 0.8 + voa * 0.6 : 0.2, passo === 3 ? 1.5 + voa * 0.8 : 1.0, 0.2);
        asas.forEach((g, i) => (g.rotation.y = (i ? -1 : 1) * (0.3 + 0.9 * Math.abs(Math.sin(t * (passo === 3 && fase === 3 ? 8 : 3))))));
        etapas.forEach((r, i) => (r.visible = passo === 3 && fase === i));
        // estrela
        const e4 = passo === 4;
        pes.forEach(({ p, k, s }) => { const ext = 1 + 0.6 * Math.sin(t * 5 - k * 0.8 + s); p.scale.y = e4 ? ext : 1; p.position.y = -0.1 - (e4 ? (ext - 1) * 0.06 : 0); });
        est.rotation.y = e4 ? t * 0.08 : 0;
        est.position.y = e4 ? 0.32 : 0.12;
        rPes.visible = e4;
      },
    };
  },
});
