// Ficha interativa: célula bacteriana, divisão binária, conjugação e seleção de bactérias resistentes por antibiótico
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  capsula: { nome: "Cápsula", texto: "Camada viscosa externa, presente em algumas espécies. Protege contra a defesa do hospedeiro e ajuda a bactéria a aderir às superfícies." },
  parede: { nome: "Parede celular", curto: "Parede", texto: "Feita de peptidoglicano. Dá forma e protege contra a entrada excessiva de água. É alvo de antibióticos como a penicilina." },
  membrana: { nome: "Membrana plasmática", curto: "Membrana", texto: "Controla a entrada e a saída de substâncias. Nas bactérias aeróbias, é nela que ocorre a respiração celular." },
  nucleoide: { nome: "Nucleoide", texto: "Região do citoplasma onde fica o cromossomo: uma molécula de DNA circular, sem carioteca envolvendo." },
  plasmidio: { nome: "Plasmídio", texto: "Pequeno DNA circular extra. Não é essencial, mas pode carregar genes úteis, como os de resistência a antibióticos." },
  ribossomo: { nome: "Ribossomos", texto: "Fazem a síntese de proteínas. São do tipo 70S, menores que os dos eucariontes, e por isso são alvo de vários antibióticos." },
  flagelo: { nome: "Flagelo", texto: "Filamento que gira como uma hélice e move a bactéria." },
  fimbria: { nome: "Fímbrias e pelo sexual", curto: "Fímbrias", texto: "Fímbrias prendem a bactéria às superfícies. O pelo sexual liga duas bactérias durante a conjugação." },
  antibiotico: { nome: "Antibiótico", texto: "Substância que mata bactérias ou impede sua multiplicação. Não age sobre vírus." },
};

const PASSOS = [
  { titulo: "Uma célula procariótica", texto: "Bactéria em forma de bastonete (bacilo). Gire e toque nas partes: não há núcleo nem organelas membranosas.", cam: [0, 3, 11], olhar: [0, 0, 0] },
  { titulo: "1. Os envoltórios", texto: "De fora para dentro: cápsula (em algumas espécies), parede de peptidoglicano e membrana plasmática. O corte mostra o interior.", cam: [3, 3, 8], olhar: [0, 0, 0] },
  { titulo: "2. DNA sem núcleo", texto: "O cromossomo circular fica no nucleoide, solto no citoplasma. Ao lado, plasmídios e muitos ribossomos 70S.", cam: [0, 5, 7], olhar: [0, 0, 0] },
  { titulo: "3. Divisão binária", texto: "O cromossomo se duplica, a célula cresce e se divide ao meio: duas bactérias geneticamente iguais. Não é mitose.", cam: [0, 3, 13], olhar: [0, 0, 0] },
  { titulo: "4. Conjugação", texto: "Pelo pelo sexual, a bactéria doadora passa uma cópia de um plasmídio à receptora. Assim um gene de resistência pode se espalhar.", cam: [0, 3, 14], olhar: [0, 0, 0] },
  { titulo: "5. O antibiótico seleciona", texto: "O antibiótico mata as sensíveis (roxas). As poucas resistentes (verdes) sobrevivem e se multiplicam: a população fica resistente.", cam: [0, 9, 12], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["capsula", "parede", "membrana", "nucleoide", "plasmidio", "ribossomo", "flagelo", "fimbria"],
  passos: PASSOS,
  envolventes: ["capsula", "parede", "membrana"],
  rotuloComecar: "Explorar ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const vidro = (cor, op) => mat(cor, { transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide });
    const mCap = vidro(0xa8f0d8, 0.18), mPar = vidro(CORES.roxo, 0.32), mMem = vidro(0xf2c94c, 0.3);
    const mDNA = mat(CORES.roxo, { emissive: 0x1a0a70 }), mPla = mat(CORES.menta, { emissive: 0x0f3b2f }), mRib = mat(0x6b6b80), mFla = mat(0x8a7f70);

    // fábrica de bactéria (usada também na divisão e na conjugação)
    function bacteria(completa = true) {
      const g = new THREE.Group();
      const corpo = (r, m, parte) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, 3.4, 12, 32), m); c.rotation.z = Math.PI / 2; return marcar(c, parte); };
      g.userData.cap = corpo(1.45, mCap, "capsula");
      g.userData.par = corpo(1.25, mPar, "parede");
      g.userData.mem = corpo(1.12, mMem, "membrana");
      g.add(g.userData.cap, g.userData.par, g.userData.mem);
      // nucleoide: DNA enovelado (curva fechada)
      const pts = []; for (let i = 0; i < 80; i++) { const a = (i / 80) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 1.1 + Math.sin(a * 5) * 0.25, Math.sin(a * 3) * 0.3, Math.sin(a) * 0.45 + Math.cos(a * 4) * 0.15)); }
      const dna = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, 0.06, 8, true), mDNA);
      g.add(marcar(dna, "nucleoide")); g.userData.dna = dna;
      const pla = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 8, 32), mPla); pla.position.set(1.9, 0.35, 0.2);
      g.add(marcar(pla, "plasmidio")); g.userData.pla = pla;
      for (let i = 0; i < 40; i++) {
        const r = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mRib);
        const x = (Math.random() - 0.5) * 4.4, a = Math.random() * Math.PI * 2, rr = 0.5 + Math.random() * 0.45;
        r.position.set(x, Math.cos(a) * rr, Math.sin(a) * rr); g.add(marcar(r, "ribossomo"));
      }
      if (completa) {
        const fp = []; for (let i = 0; i <= 30; i++) { const s = i / 30; fp.push(new THREE.Vector3(3.1 + s * 3, Math.sin(s * 12) * 0.35, Math.cos(s * 12) * 0.35)); }
        const fla = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fp), 80, 0.06, 6), mFla); g.add(marcar(fla, "flagelo")); g.userData.fla = fla;
        for (let i = 0; i < 14; i++) {
          const x = -2 + (i % 7) * 0.65, a = (i < 7 ? 1 : -1) * (0.9 + (i % 3) * 0.4);
          const d = new THREE.Vector3(0, Math.cos(a), Math.sin(a));
          g.add(marcar(tubo([x, d.y * 1.2, d.z * 1.2], [x, d.y * 1.75, d.z * 1.75], 0.025, mFla), "fimbria"));
        }
      }
      return g;
    }
    const b = bacteria(true); cena.add(b);
    const R = (t, cor, alt = 0.42) => { const r = rotulo(t, { cor, altura: alt }); cena.add(r); return r; };
    const rEnv = [R("cápsula", "#1C8D70"), R("parede", "#3815E8"), R("membrana", "#B8860B")];
    const rNuc = R("nucleoide (DNA)", "#3815E8"), rPla = R("plasmídio", "#1C8D70");

    // divisão binária: duas metades
    const filhas = [bacteria(false), bacteria(false)]; filhas.forEach((f) => { f.scale.setScalar(0.75); cena.add(f); });
    const rDiv = R("2 bactérias iguais", "#3815E8", 0.55);

    // conjugação: doadora e receptora
    const doa = bacteria(false), rec = bacteria(false); cena.add(doa, rec);
    doa.position.set(-3.4, 0, 0); rec.position.set(3.4, 0, 0); doa.scale.setScalar(0.7); rec.scale.setScalar(0.7);
    rec.userData.pla.visible = false;
    const pelo = tubo([-1.3, 0, 0], [1.3, 0, 0], 0.09, mat(CORES.laranja)); cena.add(marcar(pelo, "fimbria"));
    const viajante = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 8, 24), mPla); cena.add(marcar(viajante, "plasmidio"));
    const rDoa = R("doadora", "#3815E8", 0.55), rRec = R("receptora", "#3815E8", 0.55), rPelo = R("pelo sexual", "#E07A00", 0.48);
    rDoa.position.set(-3.4, 1.7, 0); rRec.position.set(3.4, 1.7, 0); rPelo.position.set(0, 0.6, 0);

    // população e antibiótico
    const pop = new THREE.Group(); cena.add(pop);
    const mSen = mat(CORES.roxo), mRes = mat(0x1c8d70, { emissive: 0x0a3a2c });
    const geo = new THREE.CapsuleGeometry(0.22, 0.6, 6, 12);
    const cel = [];
    for (let i = 0; i < 36; i++) {
      const res = i % 12 === 0; const m = new THREE.Mesh(geo, res ? mRes : mSen.clone());
      const x = ((i % 6) - 2.5) * 1.3, z = (Math.floor(i / 6) - 2.5) * 1.3;
      m.position.set(x + (Math.random() - 0.5) * 0.3, 0, z + (Math.random() - 0.5) * 0.3); m.rotation.set(Math.PI / 2, 0, Math.random() * 3);
      m.userData = { res, x: m.position.x, z: m.position.z };
      pop.add(marcar(m, "antibiotico")); cel.push(m);
    }
    const novas = [];
    for (let i = 0; i < 27; i++) { const m = new THREE.Mesh(geo, mRes); pop.add(m); novas.push(m); }
    const gotas = Array.from({ length: 24 }, () => { const g = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat(0xe5484d, { emissive: 0x500000 })); g.userData = { x: (Math.random() - 0.5) * 8, z: (Math.random() - 0.5) * 8, d: Math.random() }; cena.add(marcar(g, "antibiotico")); return g; });
    const rAnt = R("antibiótico", "#E5484D"), rRes = R("resistentes sobrevivem", "#1C8D70");

    return {
      animar(dt, passo, t) {
        const so = (p) => p === passo;
        b.visible = passo <= 2;
        const corte = passo === 1 ? suave(limitar(t / 1.2)) : 0;
        // "abre" os envoltórios afastando-os um do outro no passo 1
        b.userData.cap.scale.set(1, 1 + corte * 0.25, 1 + corte * 0.25);
        b.userData.par.scale.set(1, 1 + corte * 0.12, 1 + corte * 0.12);
        rEnv.forEach((r, i) => { r.visible = so(1); r.position.set(-1.5 + i * 1.6, 1.9 + corte * 0.4 - i * 0.55 + i * 0.2, 1.5 + corte * 0.4 - i * 0.35); });
        b.userData.cap.material.opacity = passo === 2 ? 0.06 : 0.18;
        b.userData.par.material.opacity = passo === 2 ? 0.1 : 0.32;
        rNuc.visible = rPla.visible = so(2);
        rNuc.position.set(-0.6, 1.0, 0.6); rPla.position.set(2.1, 1.0, 0.4);
        b.userData.dna.rotation.y = passo === 2 ? t * 0.3 : 0;
        b.rotation.y = passo === 0 ? Math.sin(t * 0.4) * 0.3 : 0;

        // divisão binária
        const div = so(3);
        filhas.forEach((f, i) => {
          f.visible = div;
          const c = (t % 6) / 6, s = suave(limitar((c - 0.2) / 0.5));
          f.position.set((i ? 1 : -1) * (1.6 + s * 2.2), 0, 0);
          f.scale.set(0.5 + 0.25 * (1 - s) + s * 0.25, 0.75, 0.75);
          f.userData.dna.scale.setScalar(0.8);
        });
        rDiv.visible = div && ((t % 6) / 6) > 0.7; rDiv.position.set(0, 1.9, 0);

        // conjugação
        const con = so(4);
        doa.visible = rec.visible = rDoa.visible = rRec.visible = con;
        const c4 = (t % 6) / 6;
        pelo.visible = rPelo.visible = con && c4 > 0.1;
        viajante.visible = con && c4 > 0.25 && c4 < 0.75;
        viajante.position.set(-1.3 + suave(limitar((c4 - 0.25) / 0.5)) * 2.6, 0, 0); viajante.rotation.y = t * 3;
        rec.userData.pla.visible = con && c4 >= 0.75;

        // antibiótico
        const ab = so(5); pop.visible = ab;
        const c5 = (t % 9) / 9;
        const morte = suave(limitar((c5 - 0.2) / 0.25)), multi = suave(limitar((c5 - 0.55) / 0.3));
        cel.forEach((m) => {
          if (m.userData.res) return;
          m.material.transparent = true; m.material.opacity = 1 - morte; m.visible = morte < 0.98;
          m.scale.setScalar(1 - morte * 0.5);
        });
        const res = cel.filter((m) => m.userData.res);
        novas.forEach((m, i) => {
          const pai = res[i % res.length], k = Math.floor(i / res.length) + 1;
          const a = (i * 2.4) % (Math.PI * 2), r = 0.6 * k;
          m.visible = ab && multi > 0.05;
          m.position.set(pai.userData.x + Math.cos(a) * r * multi, 0, pai.userData.z + Math.sin(a) * r * multi);
          m.rotation.set(Math.PI / 2, 0, a); m.scale.setScalar(multi);
        });
        gotas.forEach((g) => {
          g.visible = ab && c5 < 0.5;
          g.position.set(g.userData.x, 4 - ((c5 * 3 + g.userData.d) % 1) * 4, g.userData.z);
        });
        rAnt.visible = ab && c5 < 0.45; rAnt.position.set(0, 4.3, 0);
        rRes.visible = ab && c5 > 0.55; rRes.position.set(0, 2.2, 0);
      },
    };
  },
});
