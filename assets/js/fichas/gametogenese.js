// Ficha interativa: espermatogênese, ovogênese, gametas por dentro e clones × descendentes variados
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  cabeca: { nome: "Cabeça do espermatozoide", curto: "Cabeça", texto: "Contém o núcleo haploide (n = 23) e, na ponta, o acrossomo." },
  acrossomo: { nome: "Acrossomo", curto: "Acrossomo", texto: "Vesícula com enzimas, formada pelo complexo golgiense. Ajuda a atravessar os envoltórios do ovócito." },
  peca: { nome: "Peça intermediária", curto: "Mitocôndrias", texto: "Cheia de mitocôndrias, que produzem o ATP usado no movimento." },
  flagelo: { nome: "Flagelo", curto: "Flagelo", texto: "Cauda que movimenta o espermatozoide." },
  ovocito: { nome: "Ovócito II", curto: "Ovócito II", texto: "Célula grande, com reservas e organelas no citoplasma. É liberado na ovulação, parado em metáfase II." },
  zona: { nome: "Zona pelúcida", curto: "Zona pelúcida", texto: "Camada de glicoproteínas em volta do ovócito." },
  corona: { nome: "Corona radiata", curto: "Corona radiata", texto: "Células foliculares que acompanham o ovócito." },
  citoI: { nome: "Cito I (2n)", texto: "Espermatócito I ou ovócito I: 46 cromossomos duplicados, pronto para a meiose I." },
  citoII: { nome: "Cito II (n)", texto: "Depois da meiose I: 23 cromossomos, cada um com duas cromátides." },
  espermatide: { nome: "Espermátide (n)", texto: "Depois da meiose II: 23 cromossomos simples. Vai se transformar em espermatozoide, sem se dividir." },
  esperma: { nome: "Espermatozoide (n)", texto: "Gameta masculino, pronto depois da espermiogênese." },
  polar: { nome: "Corpúsculo polar", texto: "Célula pequena, com quase nenhum citoplasma, formada na divisão desigual. Degenera." },
  ovulo: { nome: "Óvulo (n)", texto: "Só se forma se houver fecundação, quando o ovócito II termina a meiose." },
  individuo: { nome: "Descendente", texto: "A cor representa a combinação de genes." },
};
const PASSOS = [
  { titulo: "Os dois gametas", texto: "Espermatozoide e ovócito II, sem escala: o ovócito é muito maior. Toque em cada parte para conhecer.", cam: [0, 1.2, 10.5], olhar: [0, 0, 0] },
  { titulo: "1. Espermatogênese", texto: "Um espermatócito I faz meiose e forma dois espermatócitos II, depois quatro espermátides, que se transformam em quatro espermatozoides.", cam: [0, 0, 12], olhar: [0, 0, 0] },
  { titulo: "2. Ovogênese", texto: "Um ovócito I divide o citoplasma de forma desigual: um ovócito II grande e um corpúsculo polar. A meiose II só termina se houver fecundação.", cam: [0, 0, 12], olhar: [0, 0, 0] },
  { titulo: "3. Reprodução assexuada: clones", texto: "Um só indivíduo origina os descendentes por mitose. Todos têm a mesma combinação de genes, salvo mutações.", cam: [0, 0, 11], olhar: [0, 0, 0] },
  { titulo: "4. Reprodução sexuada: variedade", texto: "Meiose e fecundação misturam os genes de dois indivíduos. Cada descendente é diferente, o que ajuda a espécie quando o ambiente muda.", cam: [0, 0, 11], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["cabeca", "acrossomo", "peca", "flagelo", "ovocito", "zona", "corona"], passos: PASSOS, envolventes: ["zona", "ovocito"],
  rotuloComecar: "Formar os gametas ›", girarNoInicio: false, distMin: 4, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const mCab = mat(CORES.roxo), mAcr = mat(CORES.menta), mPec = mat(CORES.laranja), mFla = mat(0x6f5cff);
    function flagelo(comp, raio) {
      const g = new THREE.Group(); const segs = [];
      for (let i = 0; i < 22; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(raio * (1 - i / 32), 10, 8), mFla); g.add(s); segs.push(s); }
      g.userData.bate = (t) => segs.forEach((s, i) => s.position.set((-i / 22) * comp, Math.sin(t * 7 - i * 0.5) * 0.012 * i * comp / 2, 0)); g.userData.bate(0); return g;
    }
    const g0 = new THREE.Group(); cena.add(g0);
    const esp = new THREE.Group(); g0.add(esp); esp.position.set(-1.35, 0, 0); esp.rotation.z = 0.12;
    const cab = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 20), mCab); cab.scale.set(1.3, 0.9, 0.7); esp.add(marcar(cab, "cabeca"));
    const acr = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2.4), mAcr); acr.rotation.z = -Math.PI / 2; acr.scale.set(0.93, 1.32, 0.75); esp.add(marcar(acr, "acrossomo"));
    for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.07, 10, 18), mPec); m.rotation.y = Math.PI / 2; m.position.x = -0.62 - i * 0.12; esp.add(marcar(m, "peca")); }
    const fl = flagelo(1.7, 0.09); fl.position.x = -1.42; esp.add(marcar(fl, "flagelo"));
    const ovo = new THREE.Group(); g0.add(ovo); ovo.position.x = 1.75;
    ovo.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(1.1, 36, 26), mat(0xffc48a, { transparent: true, opacity: 0.75 })), "ovocito"));
    const nu = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 14), mat(CORES.laranja)); nu.position.set(0.2, 0.2, 0.95); ovo.add(marcar(nu, "ovocito"));
    ovo.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(1.32, 36, 26), mat(0x9a8cff, { transparent: true, opacity: 0.25, depthWrite: false })), "zona"));
    const mCo = mat(0xff9fc0); for (let i = 0; i < 70; i++) { const y = 1 - (2 * i + 1) / 70, r = Math.sqrt(1 - y * y), f = i * 2.4; const p = new THREE.Vector3(Math.cos(f) * r, y, Math.sin(f) * r); if (p.z > 0.45) continue; const c = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mCo); c.position.copy(p.multiplyScalar(1.47)); ovo.add(marcar(c, "corona")); }
    // árvores
    const mTubo = mat(0xc9c4e8);
    const no = (g, x, y, r, cor, parte) => { const n = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat(cor)); n.position.set(x, y, 0); g.add(marcar(n, parte)); return n; };
    const rr = (g, txt, x, y, cor = "#3815E8") => { const r = rotulo(txt, { cor, altura: 0.46 }); r.position.set(x, y, 0.6); g.add(r); return r; };
    const A = new THREE.Group(); cena.add(A); const nivA = [[], [], [], []];
    nivA[0].push(no(A, 0, 3, 0.6, CORES.roxo, "citoI"), rr(A, "espermatócito I · 2n", 0, 3.9));
    for (const s of [-1, 1]) {
      nivA[1].push(tubo([0, 2.5, 0], [s * 1.5, 1.4, 0], 0.03, mTubo), no(A, s * 1.5, 1.1, 0.46, 0x6f5cff, "citoII"));
      for (const q of [-1, 1]) {
        const x = s * 1.5 + q * 0.7;
        nivA[2].push(tubo([s * 1.5, 0.7, 0], [x, -0.4, 0], 0.03, mTubo), no(A, x, -0.7, 0.32, CORES.verde, "espermatide"));
        const e = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 12), mCab); c.scale.set(1.3, 0.9, 0.8); e.add(c); const f = flagelo(1.1, 0.055); f.position.x = -0.24; e.add(f); e.rotation.z = Math.PI / 2; e.position.set(x, -2, 0); marcar(e, "esperma"); A.add(e); e.userData.f = f; nivA[3].push(e);
      }
    }
    nivA[0][1].userData.fixo = 1; nivA[1].push(rr(A, "meiose I · n", 0, 1.35, "#6F5CFF")); nivA[2].push(rr(A, "meiose II · n", 0, -0.05, "#1C8D70")); nivA[3].push(rr(A, "4 espermatozoides", 0, -3.85));
    nivA.flat().forEach((o) => o.parent ?? A.add(o));
    const B = new THREE.Group(); cena.add(B); const nivB = [[], [], []];
    nivB[0].push(no(B, 0, 2.7, 0.85, CORES.laranja, "citoI"), rr(B, "ovócito I · 2n", 0, 3.95, "#B85F00"));
    nivB[1].push(tubo([0, 1.8, 0], [0, 1, 0], 0.03, mTubo), no(B, 0, 0.1, 0.85, 0xffa94d, "citoII"), tubo([0.5, 2, 0], [1.75, 0.8, 0], 0.03, mTubo), no(B, 1.9, 0.6, 0.22, 0xaaa6c4, "polar"), rr(B, "ovócito II · n", -2.3, 0.1, "#B85F00"), rr(B, "corpúsculo polar", 2.2, 0.0, "#6B6885"));
    nivB[2].push(tubo([0, -0.8, 0], [0, -1.6, 0], 0.03, mTubo), no(B, 0, -2.5, 0.85, CORES.menta, "ovulo"), tubo([0.5, -0.55, 0], [1.75, -1.7, 0], 0.03, mTubo), no(B, 1.9, -1.9, 0.22, 0xaaa6c4, "polar"), rr(B, "óvulo · n", -2, -2.5, "#1C8D70"), rr(B, "só com fecundação", 0, -3.75));
    nivB.flat().forEach((o) => o.parent ?? B.add(o));
    // clones e variedade
    const C = new THREE.Group(), D = new THREE.Group(); cena.add(C, D);
    const ser = (g, x, y, cor, e = 1) => { const p = new THREE.Group(); const m = mat(cor); const corpo = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.1, 24), m), cb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), m); cb.position.y = 0.62; p.add(corpo, cb); p.position.set(x, y, 0); p.scale.setScalar(e); g.add(marcar(p, "individuo")); return p; };
    ser(C, 0, 2, CORES.roxo, 1.2); const fC = [], fD = [];
    for (let i = 0; i < 8; i++) fC.push(ser(C, -2.1 + (i % 4) * 1.4, i < 4 ? -0.4 : -2.4, CORES.roxo, 0.9));
    ser(D, -1.1, 2, CORES.roxo, 1.2); ser(D, 1.1, 2, CORES.laranja, 1.2);
    [0x6b2fb0, 0xc05a4a, 0x8f49d6, 0xe59a3a, 0x4a35c9, 0xb06a8a, 0xd97b20, 0x7a4fb0].forEach((c, i) => fD.push(ser(D, -2.1 + (i % 4) * 1.4, i < 4 ? -0.4 : -2.4, c, 0.9)));
    const surge = (lista, ini, t) => { const s = suave(limitar(t - ini)); lista.forEach((o) => { o.visible = s > 0.02; }); };
    return {
      animar(dt, passo, t) {
        g0.visible = passo === 0; A.visible = passo === 1; B.visible = passo === 2; C.visible = passo === 3; D.visible = passo === 4;
        fl.userData.bate(t); if (passo === 0) ovo.rotation.y = Math.sin(t * 0.4) * 0.2;
        if (passo === 1) { nivA.forEach((n, i) => surge(n, i * 1.4, t)); nivA[3].forEach((e) => e.userData.f?.userData.bate(t)); }
        if (passo === 2) nivB.forEach((n, i) => surge(n, i * 1.7, t));
        if (passo >= 3) (passo === 3 ? fC : fD).forEach((p, i) => p.scale.setScalar(Math.max(0.001, 0.9 * suave(limitar((t - 0.5 - i * 0.3) * 2)))));
      },
    };
  },
});
