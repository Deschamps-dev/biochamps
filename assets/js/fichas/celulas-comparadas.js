// Ficha interativa: célula procariótica, célula animal, célula vegetal e endossimbiose
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  membrana: { nome: "Membrana plasmática", curto: "Membrana", texto: "Presente em todas as células. Envolve o citoplasma e controla as trocas com o meio." },
  parede: { nome: "Parede celular", curto: "Parede", texto: "Envoltório rígido por fora da membrana. Nas plantas é de celulose; nas bactérias, de peptidoglicano." },
  nucleoide: { nome: "Nucleoide (DNA bacteriano)", curto: "Nucleoide", texto: "Região onde fica o DNA circular da bactéria, sem carioteca envolvendo." },
  ribossomo: { nome: "Ribossomos", curto: "Ribossomos", texto: "Produzem proteínas. Existem em todas as células, procarióticas e eucarióticas." },
  flagelo: { nome: "Flagelo", texto: "Estrutura de locomoção de muitas bactérias." },
  nucleo: { nome: "Núcleo", curto: "Núcleo", texto: "DNA envolvido pela carioteca. Característica das células eucarióticas." },
  mitocondria: { nome: "Mitocôndria", curto: "Mitocôndria", texto: "Organela da respiração celular. Tem DNA próprio e se originou de uma bactéria englobada (endossimbiose)." },
  cloroplasto: { nome: "Cloroplasto", curto: "Cloroplasto", texto: "Organela da fotossíntese, exclusiva de plantas e algas. Também tem DNA próprio." },
  vacuolo: { nome: "Vacúolo central", curto: "Vacúolo", texto: "Grande bolsa com água e substâncias dissolvidas, típica das células vegetais adultas. Ajuda a manter a célula túrgida." },
  centriolo: { nome: "Centríolos", texto: "Estruturas de microtúbulos presentes nas células animais. Originam cílios e flagelos." },
};

const PASSOS = [
  { titulo: "Três tipos de célula", texto: "Uma bactéria (procariótica), uma célula animal e uma célula vegetal (eucarióticas). Gire e toque nas partes.", cam: [0, 6, 17.5], olhar: [0, 0, 0] },
  { titulo: "1. A célula procariótica", texto: "A bactéria não tem núcleo: o DNA fica no nucleoide, solto no citoplasma. Tem membrana, ribossomos, parede celular e, muitas vezes, flagelo. Não tem organelas membranosas.", cam: [-6.4, 2.5, 6.5], olhar: [-6.4, 0.3, 0] },
  { titulo: "2. A célula animal", texto: "É eucariótica: tem núcleo com carioteca e organelas membranosas, como as mitocôndrias. Tem centríolos e não tem parede celular.", cam: [0, 3, 9.5], olhar: [0, 0.4, 0] },
  { titulo: "3. A célula vegetal", texto: "Também é eucariótica, mas tem parede celular de celulose, cloroplastos e um grande vacúolo central, que empurra o núcleo para a borda.", cam: [6.2, 3.5, 10], olhar: [6.2, 0.4, 0] },
  { titulo: "4. O que todas têm", texto: "Membrana plasmática, citoplasma, ribossomos e DNA estão presentes nas três. É o que toda célula precisa para viver.", cam: [0, 6, 17.5], olhar: [0, 0, 0] },
  { titulo: "5. Endossimbiose", texto: "Uma célula ancestral englobou uma bactéria que não foi digerida. Elas passaram a viver juntas, e a bactéria deu origem à mitocôndria. Os cloroplastos surgiram de forma parecida, a partir de cianobactérias.", cam: [-1.2, 3, 8.5], olhar: [-1.2, 0.3, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["membrana", "parede", "nucleoide", "nucleo", "mitocondria", "cloroplasto", "vacuolo", "ribossomo"],
  passos: PASSOS,
  envolventes: ["parede", "membrana", "nucleo", "vacuolo"],
  rotuloComecar: "Comparar ›",
  distMin: 2.5, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const vidro = (cor, op = 0.28) => mat(cor, { transparent: true, opacity: op, depthWrite: false });
    const mMem = vidro(0xb8b0ff), mPar = vidro(0x6fcf7a, 0.35), mRib = mat(CORES.roxoEsc), mNuc = vidro(CORES.roxo, 0.55);
    const mMit = mat(CORES.laranja), mClo = mat(0x2fa84f), mVac = vidro(0x7fd3ff, 0.4), mDNA = mat(0xe5484d), mCen = mat(0x141414);
    const membranas = [];
    const ribos = (g, n, rx, ry, rz) => { for (let i = 0; i < n; i++) { const r = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mRib); const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(Math.random() * 0.85); r.position.set(v.x * rx, v.y * ry, v.z * rz); g.add(marcar(r, "ribossomo")); } };
    const mito = (escala = 1) => {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.22 * escala, 0.55 * escala, 6, 12), mMit);
      m.rotation.z = Math.PI / 2;
      return marcar(m, "mitocondria");
    };
    const R = (g, t, cor, x, y, z) => { const r = rotulo(t, { cor, altura: 0.42 }); r.position.set(x, y, z); g.add(r); return r; };

    // ---- bactéria ----
    const bac = new THREE.Group(); bac.position.set(-6.4, 0, 0); cena.add(bac);
    const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.75, 1.6, 8, 20), mMem); corpo.rotation.z = Math.PI / 2; bac.add(marcar(corpo, "membrana")); membranas.push(corpo);
    const par = new THREE.Mesh(new THREE.CapsuleGeometry(0.88, 1.6, 8, 20), mPar); par.rotation.z = Math.PI / 2; bac.add(marcar(par, "parede"));
    const pts = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 0.55 + Math.sin(a * 5) * 0.12, Math.sin(a) * 0.3, Math.cos(a * 3) * 0.2)); }
    bac.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 80, 0.035, 6, true), mDNA), "nucleoide"));
    ribos(bac, 40, 1.4, 0.6, 0.6);
    const fl = []; for (let i = 0; i <= 18; i++) fl.push(new THREE.Vector3(1.6 + i * 0.08, Math.sin(i * 0.6) * 0.18, 0));
    bac.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fl), 40, 0.03, 6), mCen), "flagelo"));
    const rBac = R(bac, "procariótica", "#141414", 0, 1.6, 0);

    // ---- célula animal ----
    const ani = new THREE.Group(); cena.add(ani);
    const memA = new THREE.Mesh(new THREE.SphereGeometry(2, 40, 28), mMem); ani.add(marcar(memA, "membrana")); membranas.push(memA);
    const nucA = new THREE.Mesh(new THREE.SphereGeometry(0.7, 28, 20), mNuc); nucA.position.set(-0.3, 0.2, 0); ani.add(marcar(nucA, "nucleo"));
    const mitsA = [[0.9, -0.6, 0.5], [0.6, 0.9, -0.6], [-0.9, -0.9, -0.4], [1.1, 0.3, -0.8]].map((p, i) => { const m = mito(); m.position.set(...p); m.rotation.y = i; ani.add(m); return m; });
    for (const r of [0, Math.PI / 2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.35, 9), mCen); c.position.set(0.6, -1.0, 0.9); c.rotation.set(r, 0, r ? 0 : Math.PI / 2); ani.add(marcar(c, "centriolo")); }
    ribos(ani, 70, 1.9, 1.9, 1.9);
    const rAni = R(ani, "animal", "#3815E8", 0, 2.6, 0);

    // ---- célula vegetal ----
    const veg = new THREE.Group(); veg.position.set(6.2, 0, 0); cena.add(veg);
    const memV = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.4, 3.4, 2, 2, 2), mMem); veg.add(marcar(memV, "membrana")); membranas.push(memV);
    const parV = new THREE.Mesh(new THREE.BoxGeometry(3.7, 3.7, 3.7), mPar); veg.add(marcar(parV, "parede"));
    const vac = new THREE.Mesh(new THREE.SphereGeometry(1.15, 28, 20), mVac); vac.scale.set(1.1, 1, 1); vac.position.set(0.2, -0.1, 0); veg.add(marcar(vac, "vacuolo"));
    const nucV = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), mNuc); nucV.position.set(-1.25, 1.1, 0.5); veg.add(marcar(nucV, "nucleo"));
    [[-1.2, -1.1, 1], [1.2, 1.2, 1.1], [1.3, -1.2, -1], [-1.2, 0.1, -1.2], [0.3, 1.35, -1.1], [-0.2, -1.35, 1.2]].forEach((p, i) => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 12), mClo); c.scale.set(1.5, 0.7, 0.9); c.position.set(...p); c.rotation.z = i; veg.add(marcar(c, "cloroplasto")); });
    const mV = mito(0.8); mV.position.set(1.3, 0.1, 1.2); veg.add(mV);
    ribos(veg, 50, 1.6, 1.6, 1.6);
    const rVeg = R(veg, "vegetal", "#1C8D70", 0, 2.6, 0);

    // ---- endossimbiose ----
    const endo = new THREE.Group(); endo.position.set(-1.2, 0, 0); cena.add(endo);
    const anc = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 24), mMem); endo.add(anc);
    const nucE = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), mNuc); nucE.position.set(-0.4, 0.2, 0); endo.add(marcar(nucE, "nucleo"));
    const bacE = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.6, 6, 12), mat(0x9a6cff)); bacE.rotation.z = Math.PI / 2; endo.add(bacE);
    const vesE = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), vidro(0xb8b0ff, 0.25)); endo.add(vesE);
    const rEndo = R(endo, "bactéria englobada", "#9A6CFF", 0, 2.2, 0);

    const todas = [rBac, rAni, rVeg];
    return {
      animar(dt, passo, t) {
        const comp = passo <= 4;
        bac.visible = ani.visible = veg.visible = comp;
        endo.visible = passo === 5;
        todas.forEach((r) => (r.visible = comp));
        // passo 4: o que é comum pulsa
        const pulso = passo === 4 ? 0.2 + 0.25 * (1 + Math.sin(t * 4)) : 0;
        membranas.forEach((m) => { if (!m.material.userData.clonado) { m.material = m.material.clone(); m.material.userData.clonado = true; } m.material.emissive.setHex(0x3815e8); m.material.emissiveIntensity = pulso; });
        mitsA.forEach((m, i) => (m.position.y += Math.sin(t * 1.5 + i) * 0.0015));
        if (passo === 5) {
          const s = suave(limitar(t / 3)), x = 3.2 - s * 2.4;
          bacE.position.set(x, 0, 0); vesE.position.set(x, 0, 0);
          vesE.visible = s > 0.55;
          vesE.material.opacity = 0.25 * (1 - suave(limitar((t - 4) / 1.5)));
          const cor = new THREE.Color(0x9a6cff).lerp(new THREE.Color(CORES.laranja), suave(limitar((t - 3.5) / 2)));
          bacE.material.color.copy(cor);
          rEndo.visible = t < 4;
        }
        bac.rotation.y = comp ? Math.sin(t * 0.4) * 0.3 : 0;
      },
    };
  },
});
