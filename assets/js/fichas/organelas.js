// Ficha interativa: o caminho da secreção (ribossomo → RER → Golgi → exocitose), lisossomos e mitocôndrias
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  membrana: { nome: "Membrana plasmática", curto: "Membrana", texto: "Limite da célula. Na exocitose, vesículas se fundem a ela e liberam seu conteúdo." },
  nucleo: { nome: "Núcleo", curto: "Núcleo", texto: "Guarda o DNA com as instruções para fabricar as proteínas." },
  rer: { nome: "Retículo endoplasmático rugoso", curto: "RER", texto: "Membranas com ribossomos aderidos. Produz proteínas que serão exportadas, enviadas para membranas ou para lisossomos." },
  rel: { nome: "Retículo endoplasmático liso", curto: "REL", texto: "Sem ribossomos. Produz lipídios (como hormônios esteroides) e participa da desintoxicação." },
  ribossomo: { nome: "Ribossomos", texto: "Unem aminoácidos e formam proteínas. Podem estar presos ao RER ou livres no citosol." },
  golgi: { nome: "Complexo golgiense", curto: "Golgi", texto: "Pilha de bolsas achatadas. Modifica, empacota e endereça as substâncias recebidas do RER." },
  vesicula: { nome: "Vesículas", texto: "Pequenas bolsas de membrana que transportam substâncias entre o RER, o Golgi e a membrana plasmática." },
  lisossomo: { nome: "Lisossomos", curto: "Lisossomos", texto: "Vesículas com enzimas digestivas, formadas pelo Golgi. Fazem a digestão intracelular." },
  mitocondria: { nome: "Mitocôndrias", curto: "Mitocôndrias", texto: "Fazem a respiração celular e produzem a maior parte do ATP que a célula usa." },
  alimento: { nome: "Partícula englobada", texto: "Entrou por fagocitose, dentro de um fagossomo. Ao se fundir com um lisossomo, forma o vacúolo digestivo." },
};

const PASSOS = [
  { titulo: "A fábrica celular", texto: "Metade de uma célula animal, aberta para ver o interior. Toque nas organelas.", cam: [2, 4, 10.5], olhar: [0, 0, 0] },
  { titulo: "1. Ribossomos e RER", texto: "Nos ribossomos presos ao retículo rugoso, as proteínas são fabricadas e entram nas bolsas do retículo, onde começam a ser modificadas.", cam: [-3, 2.5, 8.5], olhar: [-1.8, 0.4, 0] },
  { titulo: "2. Do RER ao Golgi", texto: "Pequenas vesículas brotam do retículo e levam as proteínas até o complexo golgiense.", cam: [0, 2.5, 9], olhar: [0, 0.3, 0] },
  { titulo: "3. Golgi e secreção", texto: "O Golgi modifica e empacota as proteínas em vesículas de secreção. Elas se fundem à membrana e liberam o conteúdo para fora: exocitose. Assim são secretados hormônios e enzimas digestivas.", cam: [3, 2.5, 9], olhar: [2.2, 0.2, 0] },
  { titulo: "4. Lisossomos", texto: "O Golgi também forma os lisossomos. Uma partícula englobada se funde com um lisossomo e é digerida pelas enzimas: é a digestão intracelular.", cam: [0.8, 0, 9], olhar: [1.2, -1.2, 0] },
  { titulo: "5. Energia para tudo isso", texto: "Fabricar, transportar e secretar gasta energia. As mitocôndrias fazem a respiração celular e fornecem o ATP.", cam: [-1, 3, 9], olhar: [-0.5, 1.2, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["nucleo", "rer", "rel", "golgi", "lisossomo", "mitocondria", "membrana"],
  passos: PASSOS,
  envolventes: ["membrana"],
  rotuloComecar: "Seguir a proteína ›",
  distMin: 2.5, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const mMem = mat(0xb8b0ff, { transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
    const mNuc = mat(CORES.roxo, { transparent: true, opacity: 0.75 }), mRer = mat(0x6fb6ff), mRel = mat(0x9ad7c6), mRib = mat(CORES.roxoEsc);
    const mGol = mat(0xf2c94c), mVes = mat(0xf2c94c, { emissive: 0x3a2a00 }), mLis = mat(0xe5484d), mMit = mat(CORES.laranja), mProt = mat(CORES.menta, { emissive: 0x1f6b55 });
    const cel = new THREE.Group(); cena.add(cel);
    // meia célula
    const mem = new THREE.Mesh(new THREE.SphereGeometry(4, 48, 32, Math.PI, Math.PI, 0, Math.PI), mMem); mem.scale.set(1.15, 0.85, 0.7); cel.add(marcar(mem, "membrana"));
    const nuc = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 24), mNuc); nuc.position.set(-3, 0.2, 0); cel.add(marcar(nuc, "nucleo"));
    // RER: placas curvas com ribossomos
    for (let i = 0; i < 4; i++) {
      const r = 1.6 + i * 0.32;
      const placa = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 8, 40, 1.4), mRer);
      placa.position.set(-3, 0.2, 0); placa.rotation.z = -0.7; placa.scale.z = 3;
      cel.add(marcar(placa, "rer"));
      for (let j = 0; j < 14; j++) { const a = -0.7 + (j / 13) * 1.4; const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mRib); s.position.set(-3 + Math.cos(a) * (r + 0.13), 0.2 + Math.sin(a) * (r + 0.13), ((j * 7) % 5 - 2) * 0.12); cel.add(marcar(s, "ribossomo")); }
    }
    // REL: túbulos
    for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.07, 8, 20, 3.5), mRel); t.position.set(-2.2 + i * 0.35, -2 + (i % 2) * 0.3, 0.3); t.rotation.set(i, i * 0.7, 0); cel.add(marcar(t, "rel")); }
    // Golgi: pilha de cisternas
    for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.95 - Math.abs(i - 2) * 0.1, 0.95 - Math.abs(i - 2) * 0.1, 0.12, 28), mGol); c.scale.z = 0.5; c.rotation.z = Math.PI / 2 + 0.25; c.position.set(0.8 + i * 0.26, 0.2 - i * 0.06, 0); cel.add(marcar(c, "golgi")); }
    // mitocôndrias
    const mitos = [[-1.2, 2, 0.6], [2.6, 1.8, -0.4], [-0.6, -2.2, -0.6]].map(([x, y, z], i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.8, 6, 14), mMit); m.position.set(x, y, z); m.rotation.z = 1.2 + i; cel.add(marcar(m, "mitocondria")); return m; });
    // lisossomos fixos
    [[2.4, -1.4, 0.5], [3.2, 0.6, 0.4]].forEach((p) => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), mLis); l.position.set(...p); cel.add(marcar(l, "lisossomo")); });
    // proteína e vesículas animadas
    const prot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 9), mProt); cel.add(prot);
    const ves = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), mat(0x6fb6ff, { transparent: true, opacity: 0.6 })); cel.add(marcar(ves, "vesicula"));
    const vesSec = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), mat(0xf2c94c, { transparent: true, opacity: 0.6 })); cel.add(marcar(vesSec, "vesicula"));
    const fora = [0, 1, 2, 3].map(() => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mProt); cel.add(p); return p; });
    const lisA = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), mLis); cel.add(marcar(lisA, "lisossomo"));
    const fago = new THREE.Mesh(new THREE.SphereGeometry(0.45, 18, 12), mat(0x8a6a4a)); cel.add(marcar(fago, "alimento"));
    const brilho = [0, 1, 2].map(() => { const b = rotulo("ATP", { cor: "#E07A00", altura: 0.3 }); cel.add(b); return b; });
    const R = (t, cor, x, y, z) => { const r = rotulo(t, { cor, altura: 0.38 }); r.position.set(x, y, z); cel.add(r); return r; };
    const rots = { rer: R("RER", "#2C7BD6", -2.2, 2.6, 0.6), golgi: R("Golgi", "#B8860B", 1.3, 1.5, 0.6), exo: R("exocitose", "#1C8D70", 4.3, 0.6, 0.6), lis: R("lisossomo", "#E5484D", 1.2, -2.8, 0.6), dig: R("vacúolo digestivo", "#8A6A4A", 0.6, -0.9, 0.6) };

    const P = { rib: new THREE.Vector3(-1.6, 1.4, 0.2), rer: new THREE.Vector3(-1.4, 0.8, 0.1), gol0: new THREE.Vector3(0.6, 0.3, 0), gol1: new THREE.Vector3(2.0, 0.0, 0), mem: new THREE.Vector3(4.3, -0.1, 0) };
    const lerp = (a, b, s) => a.clone().lerp(b, s);
    return {
      animar(dt, passo, t) {
        prot.visible = passo === 1;
        if (passo === 1) prot.position.copy(lerp(P.rib, P.rer, suave(limitar((t % 3) / 2))));
        ves.visible = passo === 2;
        if (passo === 2) ves.position.copy(lerp(P.rer, P.gol0, suave(limitar((t % 3.5) / 2.8))));
        const e = passo === 3 ? (t % 5) / 5 : 0;
        vesSec.visible = passo === 3 && e < 0.62;
        vesSec.position.copy(lerp(P.gol1, P.mem, suave(limitar(e / 0.6))));
        fora.forEach((p, i) => { p.visible = passo === 3 && e >= 0.6; const s = limitar((e - 0.6) / 0.4); p.position.set(4.3 + s * 1.4, -0.1 + (i - 1.5) * 0.25 * (0.3 + s), (i % 2 ? 1 : -1) * s * 0.4); });
        const l = passo === 4 ? suave(limitar((t % 6) / 3)) : 0;
        lisA.visible = fago.visible = passo === 4;
        fago.position.set(1.2, -1.6, 0.3);
        lisA.position.copy(lerp(new THREE.Vector3(2.6, -0.4, 0.3), new THREE.Vector3(1.45, -1.45, 0.3), l));
        fago.scale.setScalar(passo === 4 ? 1 - 0.5 * suave(limitar(((t % 6) - 3) / 2.5)) : 1);
        brilho.forEach((b, i) => { b.visible = passo === 5; const s = ((t * 0.5 + i / 3) % 1); const m = mitos[i].position; b.position.set(m.x + s * 0.6, m.y + 0.4 + s * 0.9, m.z + 0.5); b.material.opacity = 1 - s; });
        mitos.forEach((m) => { if (!m.material.userData.clonado) { m.material = m.material.clone(); m.material.userData.clonado = true; } if (passo === 5) m.material.emissive.setHex(Math.sin(t * 5) > 0 ? 0x5a2a00 : 0x000000); else if (passo !== 0) m.material.emissive.setHex(0); });
        rots.rer.visible = passo === 1 || passo === 2;
        rots.golgi.visible = passo === 2 || passo === 3;
        rots.exo.visible = passo === 3;
        rots.lis.visible = passo === 4;
        rots.dig.visible = passo === 4 && l > 0.95;
      },
    };
  },
});
