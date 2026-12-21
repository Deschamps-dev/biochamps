// Ficha interativa: musgo, samambaia, pinheiro e angiosperma lado a lado, com as novidades evolutivas de cada grupo
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  musgo: { nome: "Musgo (briófita)", curto: "Musgo", texto: "Avascular e pequeno. A parte verde é o gametófito (n), a fase dominante." },
  capsula: { nome: "Esporófito do musgo", texto: "Haste com cápsula que cresce sobre o gametófito e depende dele. Na cápsula, a meiose forma esporos." },
  anterozoide: { nome: "Anterozoides", texto: "Gametas masculinos com flagelos. Nadam numa película de água até a oosfera. Briófitas e pteridófitas dependem de água." },
  samambaia: { nome: "Samambaia (pteridófita)", curto: "Samambaia", texto: "Primeiro grupo com vasos condutores. A planta que vemos é o esporófito (2n)." },
  vasos: { nome: "Vasos condutores", texto: "Xilema leva água e sais minerais da raiz para cima; floema distribui a seiva com açúcares." },
  soros: { nome: "Soros", texto: "Grupos de esporângios na face de baixo das folhas. Liberam esporos, que formam o prótalo." },
  pinheiro: { nome: "Pinheiro (gimnosperma)", curto: "Pinheiro", texto: "Tem sementes, mas nuas: não há flores nem frutos. A reprodução ocorre nos estróbilos (pinhas)." },
  polen: { nome: "Grão de pólen", texto: "Gametófito masculino levado pelo vento. Forma o tubo polínico, e a fecundação deixa de depender da água." },
  angiosperma: { nome: "Planta com flor (angiosperma)", curto: "Angiosperma", texto: "O grupo com flores e frutos, o maior de todos." },
  flor: { nome: "Flor e fruto", texto: "A flor atrai polinizadores. Depois da fecundação, o ovário vira fruto e os óvulos viram sementes." },
  abelha: { nome: "Abelha polinizadora", texto: "Atraída por cor, perfume e néctar, leva pólen de uma flor para outra." },
};

const PASSOS = [
  { titulo: "Quatro grupos de plantas", texto: "Da esquerda para a direita: briófita, pteridófita, gimnosperma e angiosperma. Gire e toque em cada planta.", cam: [0, 3.5, 12.5], olhar: [0, 1.8, 0] },
  { titulo: "1. Musgo: dependente da água", texto: "Sem vasos, o musgo é baixinho. Com a chuva, anterozoides nadam até a oosfera. O esporófito cresce em cima e solta esporos pela cápsula.", cam: [-6, 1.6, 4.5], olhar: [-6, 0.6, 0] },
  { titulo: "2. Samambaia: vasos condutores", texto: "Xilema e floema levam água e seiva pelo corpo todo: a planta pode crescer. Os soros, sob as folhas, liberam esporos.", cam: [-2, 3, 7], olhar: [-2, 1.6, 0] },
  { titulo: "3. Pinheiro: pólen e semente", texto: "O vento leva o pólen dos cones masculinos aos femininos. O tubo polínico dispensa a água, e as sementes ficam nuas sobre as escamas.", cam: [2.5, 4, 10], olhar: [2, 2.8, 0] },
  { titulo: "4. Angiosperma: flor e fruto", texto: "A abelha leva o pólen de flor em flor. Depois da fecundação, as pétalas caem, o ovário cresce e vira fruto com sementes dentro.", cam: [6, 2.6, 6], olhar: [6, 1.8, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["musgo", "samambaia", "pinheiro", "angiosperma", "vasos", "polen"],
  passos: PASSOS,
  rotuloComecar: "Comparar ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z, alt = 0.42) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const chao = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 0.3, 48), mat(0x8a6a48)); chao.scale.z = 0.35; chao.position.y = -0.15; cena.add(chao);
    const verde = mat(0x2f9e4f), verdeC = mat(0x5fcf6f), marrom = mat(0x7a5232);

    // MUSGO (x = -6)
    const musgo = new THREE.Group(); musgo.position.x = -6; cena.add(musgo);
    for (let i = 0; i < 26; i++) {
      const x = (Math.random() - 0.5) * 1.6, z = (Math.random() - 0.5) * 1.2, h = 0.35 + Math.random() * 0.25;
      musgo.add(marcar(tubo([x, 0, z], [x, h, z], 0.03, verde), "musgo"));
      for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 5), verdeC); f.position.set(x, 0.1 + k * h / 4, z); f.rotation.z = (k % 2 ? 1 : -1) * 0.9; musgo.add(marcar(f, "musgo")); }
    }
    const haste = tubo([0, 0.55, 0], [0, 1.4, 0], 0.025, mat(0xc79a3b)); musgo.add(marcar(haste, "capsula"));
    const caps = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.16, 6, 10), mat(0xa0702a)); caps.position.y = 1.5; caps.rotation.z = 0.4; musgo.add(marcar(caps, "capsula"));
    const gotas = Array.from({ length: 12 }, () => { const g = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0x7fd3ff, { transparent: true, opacity: 0.8 })); g.userData = { x: (Math.random() - 0.5) * 1.6, z: (Math.random() - 0.5) * 1, f: Math.random() }; musgo.add(g); return g; });
    const anteros = Array.from({ length: 6 }, (_, i) => { const a = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat(CORES.laranja, { emissive: 0x552200 })); a.userData.i = i; musgo.add(marcar(a, "anterozoide")); return a; });
    const espM = Array.from({ length: 14 }, (_, i) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 5), mat(0x6b3a1e)); e.userData.f = i / 14; musgo.add(e); return e; });
    const rMus = R("briófita", "#2F9E4F", -6, 2.1, 0), rAgua = R("anterozoides nadando", "#E07A00", -6, -0.6, 1, 0.3), rEsp = R("esporos", "#7A5232", -5.2, 1.9, 0, 0.3);

    // SAMAMBAIA (x = -2)
    const sam = new THREE.Group(); sam.position.x = -2; cena.add(sam);
    const frondes = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2, f = new THREE.Group(); f.rotation.y = a; sam.add(f);
      const pts = []; for (let k = 0; k <= 10; k++) { const s = k / 10; pts.push(new THREE.Vector3(s * 1.8, s * 2.4 - s * s * 1.0, 0)); }
      const cur = new THREE.CatmullRomCurve3(pts);
      f.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(cur, 20, 0.03, 5), verde), "samambaia"));
      for (let k = 1; k < 10; k++) {
        const p = cur.getPoint(k / 10), l = 0.35 * (1 - k / 12);
        for (const sgn of [-1, 1]) { const fol = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.015, l), verdeC); fol.position.set(p.x, p.y, sgn * l / 2); sam.children.includes(f) && f.add(marcar(fol, "samambaia")); }
        if (k % 2 === 0) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), mat(0x8a4b1e)); s.position.set(p.x, p.y - 0.03, 0.12); f.add(marcar(s, "soros")); }
      }
      frondes.push(f);
    }
    const xilema = tubo([0, -0.1, 0], [0, 0.6, 0], 0.08, mat(0x4aa3ff, { emissive: 0x0a3a7a, transparent: true, opacity: 0.85 })); sam.add(marcar(xilema, "vasos"));
    const seiva = Array.from({ length: 18 }, (_, i) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 5), mat(i % 2 ? 0x4aa3ff : 0xffd84a, { emissive: i % 2 ? 0x0a3a7a : 0x5a4000 })); e.userData = { i, f: Math.random() }; sam.add(e); return e; });
    const espS = Array.from({ length: 16 }, (_, i) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 5), mat(0x6b3a1e)); e.userData.f = i / 16; e.userData.a = Math.random() * Math.PI * 2; sam.add(e); return e; });
    const rSam = R("pteridófita", "#2F9E4F", -2, 3.0, 0), rVas = R("vasos condutores", "#0A7FB5", -0.6, 0.6, 1.2, 0.32), rSor = R("soros", "#8A4B1E", -3.4, 2.4, 0.4, 0.32);

    // PINHEIRO (x = 2)
    const pin = new THREE.Group(); pin.position.x = 2; cena.add(pin);
    pin.add(marcar(tubo([0, 0, 0], [0, 4.6, 0], 0.16, marrom), "pinheiro"));
    [[1.3, 1.1, 1.4], [1.05, 1.0, 2.4], [0.8, 0.9, 3.3], [0.5, 0.8, 4.1]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20), mat(0x1e6b3a)); c.position.y = y; pin.add(marcar(c, "pinheiro")); });
    const coneM = [[-0.9, 1.6, 0.6], [0.8, 2.6, 0.5]].map(([x, y, z]) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.2, 4, 8), mat(0xd4a23a)); c.position.set(x, y, z); pin.add(marcar(c, "polen")); return c; });
    const coneF = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 10), mat(0x8a5a2a)); coneF.position.set(0.55, 3.6, 0.45); coneF.rotation.z = Math.PI; pin.add(marcar(coneF, "pinheiro"));
    const polen = Array.from({ length: 24 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 5), mat(0xffd84a, { emissive: 0x5a4000 })); p.userData = { o: i % 2, f: Math.random(), w: Math.random() }; pin.add(marcar(p, "polen")); return p; });
    const rPin = R("gimnosperma", "#1E6B3A", 2, 5.3, 0), rVento = R("pólen ao vento", "#B8860B", 3.3, 2.0, 1, 0.32), rSem = R("semente nua", "#8A5A2A", 1.3, 4.3, 0.8, 0.32);

    // ANGIOSPERMA (x = 6)
    const ang = new THREE.Group(); ang.position.x = 6; cena.add(ang);
    ang.add(marcar(tubo([0, 0, 0], [0, 2.2, 0], 0.05, verde), "angiosperma"));
    [0.7, 1.3].forEach((y, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.35, 14, 8), verdeC); f.scale.set(1.5, 0.15, 0.6); f.position.set(i ? -0.4 : 0.4, y, 0); f.rotation.z = i ? 0.4 : -0.4; ang.add(marcar(f, "angiosperma")); });
    const flor = new THREE.Group(); flor.position.y = 2.25; ang.add(flor);
    const petalas = Array.from({ length: 5 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 8), mat(0xff7eb6)); p.scale.set(1, 0.18, 0.55); const a = (i / 5) * Math.PI * 2; p.position.set(Math.cos(a) * 0.3, 0.05, Math.sin(a) * 0.3); p.rotation.y = -a; flor.add(marcar(p, "flor")); return p; });
    const ovario = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), mat(0x8fd14f)); flor.add(marcar(ovario, "flor"));
    const miolo = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), mat(0xffd84a)); miolo.position.y = 0.12; flor.add(marcar(miolo, "flor"));
    const abelha = new THREE.Group(); ang.add(abelha);
    const corpoA = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.16, 6, 10), mat(0xf2b705)); corpoA.rotation.z = Math.PI / 2; abelha.add(marcar(corpoA, "abelha"));
    [-0.04, 0.05].forEach((x) => { const lis = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.035, 12), mat(0x141414)); lis.rotation.z = Math.PI / 2; lis.position.x = x; abelha.add(marcar(lis, "abelha")); });
    const asas = [-1, 1].map((s) => { const a = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat(0xffffff, { transparent: true, opacity: 0.6 })); a.scale.set(0.6, 0.1, 1); a.position.set(0, 0.1, s * 0.1); abelha.add(a); return a; });
    const rAng = R("angiosperma", "#D6457E", 6, 3.2, 0), rFruto = R("ovário → fruto", "#2F9E4F", 6, 1.6, 1, 0.32);

    return {
      animar(dt, passo, t) {
        rMus.visible = rSam.visible = rPin.visible = rAng.visible = passo === 0;
        // musgo
        const m = passo === 1, c1 = (t % 7) / 7;
        gotas.forEach((g) => { g.visible = m && c1 < 0.35; const c = (c1 / 0.35 + g.userData.f) % 1; g.position.set(g.userData.x, 1.6 - c * 1.6, g.userData.z); });
        anteros.forEach((a) => { a.visible = m && c1 > 0.2 && c1 < 0.6; const s = limitar((c1 - 0.2) / 0.4); const ang0 = a.userData.i; a.position.set(-0.8 + ang0 * 0.08 + s * 0.8, 0.62 + Math.sin(t * 8 + ang0) * 0.03, -0.3 + ang0 * 0.1 - s * (ang0 * 0.1 - 0.3)); });
        const cresc = m ? suave(limitar((c1 - 0.55) / 0.2)) : 1;
        haste.scale.y = Math.max(0.01, cresc); haste.position.y = 0.55 + 0.425 * cresc; caps.visible = cresc > 0.9; caps.position.y = 0.55 + 0.95 * cresc;
        espM.forEach((e) => { e.visible = m && c1 > 0.8; const c = ((c1 - 0.8) / 0.2 + e.userData.f) % 1; e.position.set(0.1 + c * 1.2, 1.5 + Math.sin(c * 6 + e.userData.f * 9) * 0.2, (e.userData.f - 0.5) * 0.6); });
        rAgua.visible = m && c1 > 0.2 && c1 < 0.6; rEsp.visible = m && c1 > 0.8;
        // samambaia
        const s2 = passo === 2;
        frondes.forEach((f, i) => (f.rotation.z = Math.sin(t * 0.8 + i) * 0.03));
        seiva.forEach((e) => { e.visible = s2; const c = (t * 0.35 + e.userData.f) % 1; const sobe = e.userData.i % 2 === 1; const fr = frondes[e.userData.i % 7]; const s = sobe ? c : 1 - c; const x = s * 1.8, y = s * 2.4 - s * s; const a = fr.rotation.y; e.position.set(Math.cos(a) * x, y, -Math.sin(a) * x); });
        espS.forEach((e) => { e.visible = s2; const c = (t * 0.2 + e.userData.f) % 1; e.position.set(Math.cos(e.userData.a) * (1 + c * 1.5), 1.4 - c * 1.2 + Math.sin(c * 9) * 0.1, Math.sin(e.userData.a) * (0.8 + c)); });
        rVas.visible = rSor.visible = s2;
        // pinheiro
        const p3 = passo === 3, c3 = (t % 6) / 6;
        polen.forEach((p) => { p.visible = p3; const c = (c3 + p.userData.f * 0.4) % 1; const o = coneM[p.userData.o].position; const alvo = coneF.position; const k = suave(c); p.position.set(o.x + (alvo.x - o.x) * k + Math.sin(c * 10 + p.userData.w * 6) * 0.25 + c * 0.4, o.y + (alvo.y - o.y) * k + Math.sin(c * 3.14) * 0.6, o.z + (alvo.z - o.z) * k + p.userData.w * 0.3); });
        coneF.scale.setScalar(p3 ? 1 + suave(limitar((c3 - 0.6) / 0.3)) * 0.4 : 1);
        rVento.visible = p3; rSem.visible = p3 && c3 > 0.7;
        // angiosperma
        const a4 = passo === 4, c4 = (t % 8) / 8;
        abelha.visible = a4 && c4 < 0.45;
        const voo = limitar(c4 / 0.35);
        abelha.position.set(1.6 - voo * 1.6 + Math.sin(t * 3) * 0.05, 2.4 + Math.sin(voo * Math.PI) * 0.6 + 0.15, 0.6 - voo * 0.5);
        asas.forEach((a, i) => (a.rotation.x = Math.sin(t * 40) * 0.6 * (i ? 1 : -1)));
        const cai = a4 ? suave(limitar((c4 - 0.45) / 0.2)) : 0, cresceF = a4 ? suave(limitar((c4 - 0.6) / 0.3)) : 0;
        petalas.forEach((p, i) => { const a = (i / 5) * Math.PI * 2; p.visible = cai < 0.98; p.position.set(Math.cos(a) * (0.3 + cai * 0.4), 0.05 - cai * 1.6, Math.sin(a) * (0.3 + cai * 0.4)); });
        miolo.visible = cai < 0.5;
        ovario.scale.setScalar(1 + cresceF * 2.2); ovario.material.color.setHex(cresceF > 0.6 ? 0xe5484d : 0x8fd14f);
        rFruto.visible = a4 && c4 > 0.6;
      },
    };
  },
});
