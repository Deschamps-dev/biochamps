// Ficha interativa: micélio, digestão extracorpórea, corpo de frutificação, esporos, micorriza e levedura em brotamento
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  chapeu: { nome: "Chapéu (píleo)", curto: "Chapéu", texto: "Parte de cima do cogumelo. Protege as lamelas, onde os esporos são produzidos." },
  lamelas: { nome: "Lamelas", texto: "Lâminas sob o chapéu. Nelas ficam os basídios, que produzem os esporos sexuados." },
  pe: { nome: "Pé (estipe)", curto: "Pé", texto: "Sustenta o chapéu acima do solo, onde o vento espalha melhor os esporos." },
  micelio: { nome: "Micélio", texto: "Conjunto de hifas que cresce no solo. É a maior parte do fungo e absorve os nutrientes." },
  folha: { nome: "Folha morta", texto: "Matéria orgânica que o fungo decompõe: as hifas liberam enzimas e absorvem os nutrientes." },
  esporo: { nome: "Esporos", texto: "Células leves que o vento leva. Num lugar úmido, cada esporo pode germinar e formar novas hifas." },
  raiz: { nome: "Raiz e micorriza", texto: "Hifas envolvem a raiz: o fungo passa água e sais minerais e recebe açúcares da planta." },
  levedura: { nome: "Levedura", texto: "Fungo unicelular. Reproduz-se por brotamento e faz fermentação alcoólica, liberando CO₂ e álcool." },
};

const PASSOS = [
  { titulo: "Um cogumelo e o que está embaixo", texto: "Acima do solo, o corpo de frutificação. Embaixo, o micélio. Gire e toque nas partes.", cam: [0, 3, 13], olhar: [0, 0.5, 0] },
  { titulo: "1. O micélio cresce", texto: "Um esporo germina e forma hifas que se ramificam no solo. O conjunto delas é o micélio.", cam: [0, 1, 11], olhar: [0, -1.5, 0] },
  { titulo: "2. Digestão fora do corpo", texto: "As hifas liberam enzimas sobre a folha morta, que é digerida fora do fungo. Depois, as hifas absorvem as moléculas pequenas.", cam: [-3, 0.5, 8], olhar: [-3, -1.6, 0] },
  { titulo: "3. Surge o cogumelo", texto: "Com umidade e alimento, as hifas se juntam e formam o corpo de frutificação: pé, chapéu e lamelas.", cam: [2, 3, 10], olhar: [0, 1.2, 0] },
  { titulo: "4. Os esporos voam", texto: "As lamelas soltam milhões de esporos, levados pelo vento. É a reprodução e a dispersão do fungo.", cam: [3, 3, 11], olhar: [1.5, 2.5, 0] },
  { titulo: "5. Micorriza", texto: "Hifas envolvem a raiz de uma planta. O fungo entrega água e sais minerais; a planta entrega açúcares. Os dois ganham.", cam: [4, 0, 8], olhar: [4, -1.6, 0] },
  { titulo: "6. A levedura brota", texto: "O fermento do pão é um fungo unicelular. Cada célula forma um broto que se solta, e a fermentação libera bolhas de CO₂.", cam: [-6, 3.4, 7], olhar: [-6.3, 3.2, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["chapeu", "lamelas", "pe", "micelio", "esporo", "levedura"],
  passos: PASSOS,
  rotuloComecar: "Ver crescer ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z, alt = 0.42) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    // solo (caixa transparente)
    const solo = new THREE.Mesh(new THREE.BoxGeometry(14, 3.2, 5), mat(0x8a5a3c, { transparent: true, opacity: 0.28, depthWrite: false }));
    solo.position.set(0, -1.6, 0); cena.add(solo);
    const sup = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), mat(0x6b4a2f, { transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
    sup.rotation.x = -Math.PI / 2; cena.add(sup);

    // micélio: hifas ramificadas, reveladas progressivamente
    const mHifa = mat(0xf4f0e6, { emissive: 0x2a2a20 });
    const hifas = [];
    function ramo(p, dir, n, nivel) {
      if (nivel > 3) return;
      let a = p.clone();
      for (let i = 0; i < n; i++) {
        const b = a.clone().add(dir.clone().multiplyScalar(0.45)).add(new THREE.Vector3((Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.15, (Math.random() - 0.5) * 0.3));
        b.y = Math.max(-3, Math.min(-0.15, b.y));
        const h = marcar(tubo(a.toArray(), b.toArray(), 0.035, mHifa), "micelio"); h.userData.ordem = nivel * 10 + i; cena.add(h); hifas.push(h);
        if (Math.random() < 0.35) { const d = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), (Math.random() < 0.5 ? 1 : -1) * 0.9); d.y += (Math.random() - 0.5) * 0.5; ramo(b, d.normalize(), Math.max(2, n - 3), nivel + 1); }
        a = b;
      }
    }
    const centro = new THREE.Vector3(0, -0.8, 0);
    for (let k = 0; k < 9; k++) { const ang = (k / 9) * Math.PI * 2; ramo(centro, new THREE.Vector3(Math.cos(ang), -0.25, Math.sin(ang) * 0.5).normalize(), 8, 0); }
    hifas.forEach((h) => (h.userData.d = h.position.distanceTo(centro)));
    const dMax = Math.max(...hifas.map((h) => h.userData.d));
    const esporoIni = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat(0x6b3a1e)); esporoIni.position.copy(centro); cena.add(marcar(esporoIni, "esporo"));

    // folha morta e enzimas
    const folha = new THREE.Mesh(new THREE.CircleGeometry(0.9, 6), mat(0xb5832f, { side: THREE.DoubleSide })); folha.scale.set(1.6, 0.8, 1);
    folha.rotation.x = -Math.PI / 2; folha.position.set(-3, -0.9, 0.4); cena.add(marcar(folha, "folha"));
    const enzimas = Array.from({ length: 14 }, (_, i) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(CORES.menta, { emissive: 0x0f5b3f })); e.userData.f = i / 14; cena.add(e); return e; });
    const nutrientes = Array.from({ length: 10 }, (_, i) => { const e = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), mat(0xffd84a)); e.userData.f = i / 10; cena.add(e); return e; });
    const rEnz = R("enzimas", "#1C8D70", -3, 0.2, 0.6, 0.36), rAbs = R("absorção", "#B8860B", -3, -2.6, 0.6, 0.36);

    // cogumelo
    const cog = new THREE.Group(); cena.add(cog);
    const pe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 2.2, 24), mat(0xf3ead8)); pe.position.y = 1.1; cog.add(marcar(pe, "pe"));
    const chap = new THREE.Mesh(new THREE.SphereGeometry(1.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xa0522d)); chap.scale.y = 0.6; chap.position.y = 2.1; cog.add(marcar(chap, "chapeu"));
    const lam = new THREE.Group(); lam.position.y = 2.08; cog.add(lam);
    for (let i = 0; i < 36; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 0.02), mat(0xe9d3b5)); const a = (i / 36) * Math.PI * 2; l.position.set(Math.cos(a) * 0.95, -0.1, Math.sin(a) * 0.95); l.rotation.y = -a; lam.add(marcar(l, "lamelas")); }
    const pintas = [[0.5, 0.6, 0.6], [-0.7, 0.55, 0.3], [0.1, 0.9, -0.4]].map(([x, y, z]) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mat(0xf3ead8)); p.position.set(x, 2.1 + y * 0.6, z); cog.add(marcar(p, "chapeu")); return p; });
    const rChap = R("chapéu", "#A0522D", 2.4, 3, 0), rLam = R("lamelas", "#B8860B", 2.5, 1.7, 0.8, 0.36), rPe = R("pé", "#7A6A50", 1, 0.6, 0.6, 0.36), rMic = R("micélio", "#7A6A50", 3.5, -2.4, 1, 0.4);

    // esporos ao vento
    const mEsp = mat(0x6b3a1e);
    const esporos = Array.from({ length: 50 }, (_, i) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), mEsp); e.userData = { a: Math.random() * Math.PI * 2, r: Math.random() * 1.2, f: Math.random(), v: 0.6 + Math.random() * 0.6 }; cena.add(marcar(e, "esporo")); return e; });

    // raiz com micorriza
    const raiz = new THREE.Group(); raiz.position.set(4, 0, 0); cena.add(raiz);
    const mRaiz = mat(0xd9b48a);
    raiz.add(marcar(tubo([0, 0.6, 0], [0, -2.8, 0], 0.16, mRaiz), "raiz"));
    [[-0.9, -1.4], [0.8, -2.0], [-0.6, -2.5]].forEach(([dx, y]) => raiz.add(marcar(tubo([0, y + 0.5, 0], [dx, y, 0.2], 0.08, mRaiz), "raiz")));
    const caule = tubo([0, 0, 0], [0, 2.5, 0], 0.12, mat(0x2f8f46)); raiz.add(caule);
    [1.4, 2.0].forEach((y, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 10), mat(0x2fbf71)); f.scale.set(1.4, 0.25, 0.7); f.position.set(i ? -0.5 : 0.5, y, 0); raiz.add(f); });
    const mantos = [];
    for (let i = 0; i < 40; i++) { const y = -0.2 - Math.random() * 2.5, a = Math.random() * Math.PI * 2; const h = tubo([Math.cos(a) * 0.18, y, Math.sin(a) * 0.18], [Math.cos(a) * (0.6 + Math.random()), y - 0.3 + Math.random() * 0.6, Math.sin(a) * (0.6 + Math.random())], 0.025, mHifa); raiz.add(marcar(h, "raiz")); mantos.push(h); }
    const setaAgua = R("água e sais →", "#0A7FB5", 4, -0.5, 1.4, 0.34), setaAcucar = R("← açúcares", "#1C8D70", 4, -1.4, 1.4, 0.34);
    const troca = Array.from({ length: 8 }, (_, i) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(i % 2 ? 0x7fd3ff : 0xffd84a)); e.userData.i = i; raiz.add(e); return e; });

    // leveduras
    const lev = new THREE.Group(); lev.position.set(-6.5, 3, 0); cena.add(lev);
    const mLev = mat(0xf2e2b8);
    const mae = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 16), mLev); mae.scale.set(1.15, 1, 1); lev.add(marcar(mae, "levedura"));
    const broto = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), mLev); lev.add(marcar(broto, "levedura"));
    const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mat(CORES.roxo)); lev.add(nuc);
    const bolhas = Array.from({ length: 10 }, (_, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), mat(0xffffff, { transparent: true, opacity: 0.6 })); b.userData.f = i / 10; lev.add(b); return b; });
    const rLev = R("levedura", "#B8860B", -6.6, 1.9, 0.8, 0.4), rCO2 = R("CO₂", "#3815E8", -5.2, 4.2, 0, 0.36);

    return {
      animar(dt, passo, t) {
        // crescimento do micélio
        const cresc = passo === 1 ? suave(limitar(t / 4)) : 1;
        hifas.forEach((h) => (h.visible = h.userData.d <= cresc * dMax + 0.01));
        esporoIni.visible = passo === 1 && t < 4.5;
        rMic.visible = passo === 0 || passo === 1;
        // digestão
        const dig = passo === 2;
        folha.visible = passo <= 2;
        folha.material.opacity = 1; folha.scale.set(1.6 * (dig ? 1 - 0.4 * limitar(t / 8) : 1), 0.8, 1);
        enzimas.forEach((e, i) => { e.visible = dig; const c = (t * 0.5 + e.userData.f) % 1; const a = i * 2.3; e.position.set(-3 + Math.cos(a) * 0.9, -1.4 + c * 0.5, 0.4 + Math.sin(a) * 0.5); });
        nutrientes.forEach((e, i) => { e.visible = dig && t > 1.5; const c = (t * 0.4 + e.userData.f) % 1; const a = i * 1.7; e.position.set(-3 + Math.cos(a) * 0.7 * (1 - c), -0.95 - c * 1.2, 0.4 + Math.sin(a) * 0.4); });
        rEnz.visible = rAbs.visible = dig;
        // cogumelo
        const sobe = passo === 3 ? suave(limitar((t - 0.3) / 2.5)) : passo >= 4 || passo === 0 ? 1 : 0;
        cog.visible = sobe > 0.01; cog.scale.set(0.3 + 0.7 * sobe, sobe, 0.3 + 0.7 * sobe);
        rChap.visible = rLam.visible = rPe.visible = passo === 0 || (passo === 3 && sobe > 0.95);
        // esporos
        esporos.forEach((e) => {
          e.visible = passo === 4;
          const c = (t * 0.25 * e.userData.v + e.userData.f) % 1;
          e.position.set(Math.cos(e.userData.a) * e.userData.r + c * 6, 1.8 - c * 0.6 + Math.sin(c * 6 + e.userData.a) * 0.4 + c * 2, Math.sin(e.userData.a) * e.userData.r);
        });
        // micorriza
        const mic = passo === 5;
        mantos.forEach((h) => (h.visible = mic || passo === 0));
        setaAgua.visible = setaAcucar.visible = mic;
        troca.forEach((e) => { e.visible = mic; const c = (t * 0.5 + e.userData.i / 8) % 1; const ida = e.userData.i % 2; const x = ida ? 1.3 - c * 1.1 : 0.2 + c * 1.1; e.position.set(x, -1 - (e.userData.i % 4) * 0.35, 0.3); });
        // levedura em brotamento
        const lv = passo === 6;
        lev.visible = rLev.visible = rCO2.visible = lv;
        const c6 = (t % 5) / 5, cr = suave(limitar(c6 / 0.6)), sai = suave(limitar((c6 - 0.65) / 0.3));
        broto.scale.setScalar(0.3 + 0.7 * cr); broto.position.set(0.85 + 0.1 * cr + sai * 1.2, 0.35 + sai * 0.4, 0);
        nuc.position.set(c6 > 0.4 && c6 < 0.65 ? 0.5 : 0, 0, 0.35);
        bolhas.forEach((b) => { const c = (t * 0.3 + b.userData.f) % 1; b.position.set(-0.4 + b.userData.f * 0.8 + Math.sin(c * 8) * 0.1, 0.6 + c * 1.6, 0.2); b.scale.setScalar(0.6 + c); });
      },
    };
  },
});
