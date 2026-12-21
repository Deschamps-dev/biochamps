// Ficha interativa: clonagem da ovelha Dolly por transferência nuclear
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  doadora: { nome: "Doadora do núcleo", curto: "Doadora do núcleo", texto: "Ovelha adulta da raça Finn Dorset, de face branca. Dela veio a célula da glândula mamária, com o DNA do núcleo." },
  ovulo: { nome: "Doadora do óvulo", texto: "Ovelha da raça Scottish Blackface, de face preta. Deu o óvulo, que perdeu o núcleo, mas manteve as mitocôndrias." },
  aluguel: { nome: "Mãe de aluguel", texto: "Outra ovelha de face preta, que gestou o embrião. Ela não passou genes para o filhote." },
  dolly: { nome: "Dolly", texto: "Nasceu em 5 de julho de 1996. Tem a face branca, como a doadora do núcleo." },
  celula: { nome: "Célula mamária", texto: "Célula somática adulta, já especializada, com o conjunto completo de cromossomos (2n)." },
  gameta: { nome: "Óvulo", texto: "Célula grande, com muito citoplasma, capaz de reprogramar o núcleo que recebe." },
  nucleoD: { nome: "Núcleo da célula mamária", curto: "Núcleo doado", texto: "Contém quase todos os genes que Dolly recebeu." },
  mito: { nome: "Mitocôndrias do óvulo", curto: "Mitocôndrias", texto: "Têm um pequeno DNA próprio. As de Dolly vieram do óvulo." },
};

const PASSOS = [
  { titulo: "Como nasceu a ovelha Dolly", texto: "Três ovelhas participaram, e nenhum macho. Gire e toque em cada uma.", cam: [0, 3, 12.5], olhar: [0, 0.6, 0] },
  { titulo: "1. As duas células", texto: "À esquerda, uma célula da glândula mamária da ovelha de face branca. À direita, um óvulo da ovelha de face preta.", cam: [0, 0.8, 7.5], olhar: [0, 0, 0] },
  { titulo: "2. Óvulo sem núcleo", texto: "Uma micropipeta retira o núcleo do óvulo. O citoplasma e as mitocôndrias ficam.", cam: [1.2, 0.8, 6.5], olhar: [1.2, 0, 0] },
  { titulo: "3. A fusão", texto: "Um pulso elétrico une as duas células. O óvulo passa a ter o núcleo da célula mamária e começa a se dividir.", cam: [0.6, 0.6, 7], olhar: [0.6, 0, 0] },
  { titulo: "4. O embrião", texto: "Por mitose: 2, 4, 8 células... Todas com o mesmo DNA nuclear. Não houve fecundação.", cam: [0, 0.8, 6], olhar: [0, 0, 0] },
  { titulo: "5. Nasce Dolly", texto: "O embrião foi gestado pela ovelha de face preta, mas nasceu um cordeiro de face branca: o núcleo decide quase tudo.", cam: [1.6, 2.2, 8.5], olhar: [1.2, 0.5, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["doadora", "ovulo", "aluguel", "dolly", "celula", "gameta", "nucleoD", "mito"],
  passos: PASSOS,
  rotuloComecar: "Clonar ›",
  distMin: 2.5, distMax: 30,
  envolventes: ["gameta", "celula"],
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z = 0, alt = 0.34) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const esf = (r, cor, x, y, z, ex) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat(cor, ex)); m.position.set(x, y, z); return m; };

    // ===== ovelhas (olham para +x)
    function ovelha(face, chave) {
      const g = new THREE.Group(), LA = 0xf7f3ea, la = { roughness: 0.95 };
      const corpo = esf(0.72, LA, 0, 0.95, 0, la); corpo.scale.set(1.25, 0.95, 0.95); g.add(corpo);
      for (let i = 0; i < 46; i++) { const y = 1 - (i / 45) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; g.add(esf(0.2, LA, Math.cos(a) * r * 0.82, 0.97 + y * 0.6, Math.sin(a) * r * 0.62, la)); }
      const cab = new THREE.Group(); cab.position.set(1.05, 1.42, 0); g.add(cab);
      const c = esf(0.27, face, 0.1, 0, 0); c.scale.set(1.35, 1, 0.85); cab.add(c);
      const foc = esf(0.17, face, 0.38, -0.08, 0); cab.add(foc);
      [-1, 1].forEach((s) => { const o = esf(0.12, face, -0.05, 0.08, s * 0.32); o.scale.set(0.6, 0.45, 1.5); cab.add(o); cab.add(esf(0.045, face === 0x2a2a2e ? 0xffffff : 0x141414, 0.26, 0.1, s * 0.18)); });
      cab.add(esf(0.2, LA, -0.05, 0.24, 0, la));
      [[-0.5, 0.3], [-0.5, -0.3], [0.5, 0.3], [0.5, -0.3]].forEach(([x, z]) => g.add(tubo([x, 0.55, z], [x, -0.25, z], 0.075, mat(face))));
      g.add(esf(0.16, LA, -0.98, 1.05, 0, la));
      marcar(g, chave); cena.add(g); g.userData.cab = cab; return g;
    }
    const BR = 0xf3dccb, PR = 0x2a2a2e;
    const o1 = ovelha(BR, "doadora"), o2 = ovelha(PR, "ovulo"), o3 = ovelha(PR, "aluguel"), dolly = ovelha(BR, "dolly");
    const chao = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 0.08, 64), mat(0xbfe8cf)); chao.scale.z = 0.42; chao.position.y = -0.3; cena.add(chao);
    const rO = [R("doadora do núcleo", "#3815E8", -4.4, 2.35), R("doadora do óvulo", "#E07A00", -1.3, 2.35), R("mãe de aluguel", "#55555F", 1.9, 2.35), R("Dolly", "#1C8D70", 4.6, 1.85)];

    // ===== células
    const cel = new THREE.Group(); cena.add(cel);
    const memb = esf(0.75, 0xb9a9ff, 0, 0, 0, { transparent: true, opacity: 0.3, depthWrite: false }); cel.add(marcar(memb, "celula"));
    const nuc = esf(0.32, 0x3815e8, 0, 0, 0); cena.add(marcar(nuc, "nucleoD"));
    const ov = new THREE.Group(); cena.add(ov);
    const zona = esf(1.42, 0xffe2b8, 0, 0, 0, { transparent: true, opacity: 0.16, depthWrite: false }); ov.add(zona);
    const cit = esf(1.2, 0xffc98a, 0, 0, 0, { transparent: true, opacity: 0.32, depthWrite: false }); ov.add(marcar(cit, "gameta"));
    for (let i = 0; i < 16; i++) { const y = 1 - (i / 15) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.13, 6, 10), mat(0x1c8d70)); m.position.set(Math.cos(a) * r * 0.85, y * 0.85, Math.sin(a) * r * 0.85); m.rotation.set(a, i, 0); ov.add(marcar(m, "mito")); }
    const nOv = esf(0.3, 0xe07a00, 0, 0, 0); cena.add(marcar(nOv, "gameta"));
    const pip = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 3, 24, 1, true), mat(0x9fd8ff, { transparent: true, opacity: 0.45, side: THREE.DoubleSide })); pip.rotation.z = Math.PI / 2; cena.add(pip);
    const raios = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.5, 6), new THREE.MeshBasicMaterial({ color: 0xffd53d })); m.userData.a = (i / 10) * Math.PI * 2; cena.add(m); return m; });
    const rC = [R("célula mamária", "#3815E8", -2, 1.15), R("óvulo", "#E07A00", 1.5, 1.75)];
    const rN = R("núcleo retirado", "#E07A00", 3.9, 0.75, 0, 0.28), rM = R("mitocôndrias ficam", "#1C8D70", 1.2, -1.75, 0, 0.28);
    const rF = R("pulso elétrico", "#B8860B", 0.6, 1.8), rE = R("mitose", "#3815E8", 0, 1.75), rNa = R("Dolly: face branca", "#1C8D70", 2.9, 1.7), rMa = R("mãe de aluguel", "#55555F", 0, 2.35);

    // ===== embrião
    const blasto = Array.from({ length: 8 }, () => { const g = new THREE.Group(); g.add(marcar(esf(0.5, 0xffc98a, 0, 0, 0, { transparent: true, opacity: 0.55, depthWrite: false }), "gameta")); g.add(marcar(esf(0.17, 0x3815e8, 0, 0, 0), "nucleoD")); cena.add(g); return g; });
    const zE = esf(1.35, 0xffe2b8, 0, 0, 0, { transparent: true, opacity: 0.16, depthWrite: false }); cena.add(zE);

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t), ov0 = passo === 0, ult = passo === 5;
        [o1, o2, o3, dolly].forEach((o, i) => { o.userData.cab.rotation.z = Math.sin(T * 1.5 + i * 1.3) * 0.12; });
        o1.visible = o2.visible = ov0; o3.visible = dolly.visible = ov0 || ult; chao.visible = ov0 || ult;
        o1.position.set(-4.4, 0, 0); o2.position.set(-1.3, 0, 0);
        o3.position.set(ult ? 0 : 1.9, 0, 0); dolly.position.set(ult ? 2.7 : 4.6, ult ? -0.12 : -0.1, ult ? 0.5 : 0);
        dolly.scale.setScalar(ult ? 0.01 + 0.62 * suave(limitar((T - 0.8) / 1.6)) : 0.68);
        if (ult) dolly.position.y += Math.abs(Math.sin(T * 3)) * 0.12 * limitar(T - 2.4);
        rO.forEach((r) => (r.visible = ov0)); rNa.visible = ult && T > 2; rMa.visible = ult;

        const lab = passo >= 1 && passo <= 3;
        const fus = passo === 3 ? suave(limitar((T - 1) / 1.6)) : 0;
        const tira = passo === 2 ? suave(limitar((T - 1.2) / 2)) : passo > 2 ? 1 : 0;
        const cx = -2 + fus * 2.6, ox = 1.5 - (passo >= 2 ? 0.3 : 0) - (passo === 3 ? 0.6 * suave(limitar(T / 1)) : 0);
        cel.visible = lab && fus < 0.98; cel.position.set(cx, 0, 0); cel.scale.setScalar(1 - fus * 0.35);
        nuc.visible = lab; nuc.position.set(cx, Math.sin(T * 2) * 0.04, 0);
        ov.visible = lab; ov.position.set(ox, 0, 0); ov.rotation.y = T * 0.25;
        nOv.visible = passo === 1 || passo === 2; nOv.position.set(ox + 0.35 + tira * 2.3, 0, 0);
        pip.visible = passo === 2; pip.position.set(ox + 1.9 + (1 - suave(limitar(T / 1.1))) * 2 + tira * 0.7, 0, 0);
        const ra = passo === 3 && T > 0.7 && T < 3.4;
        raios.forEach((m) => { m.visible = ra; const a = m.userData.a + T, r = 1.65 + Math.sin(T * 18 + m.userData.a * 3) * 0.12; m.position.set(ox + Math.cos(a) * r, Math.sin(a) * r, 0); m.rotation.z = a + Math.PI / 2; });
        rC.forEach((r) => (r.visible = passo === 1)); rN.visible = passo === 2 && T > 2.6; rM.visible = passo === 2 && T > 2; rF.visible = ra;

        const emb = passo === 4; zE.visible = emb; rE.visible = emb;
        const fase = emb ? limitar(T / 5) * 3 : 0;
        blasto.forEach((g, i) => {
          const nasce = i === 0 ? 0 : i === 1 ? 0 : i < 4 ? 1 : 2;
          g.visible = emb && (i === 0 || fase > nasce);
          const n = Math.min(3, fase), s = n < 1 ? 1.9 - 0.45 * n : n < 2 ? 1.45 - 0.3 * (n - 1) : 1.15 - 0.2 * (n - 2);
          g.scale.setScalar(s);
          const a = suave(limitar(fase)), b = suave(limitar(fase - 1)), c = suave(limitar(fase - 2));
          g.position.set((i & 1 ? 1 : -1) * 0.42 * a, (i & 2 ? 1 : -1) * 0.42 * b, (i & 4 ? 1 : -1) * 0.42 * c);
        });
      },
    };
  },
});
