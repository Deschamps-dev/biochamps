// Ficha interativa: o microscópio óptico, o caminho da luz, o aumento e as células da cortiça
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo, junta } from "./rotulos.js";

const PARTES = {
  ocular: { nome: "Ocular", curto: "Ocular", texto: "Lente onde se coloca o olho. Geralmente aumenta 10 vezes (10×)." },
  objetiva: { nome: "Objetivas", curto: "Objetivas", texto: "Lentes próximas da lâmina, presas ao revólver. Aumentos comuns: 4×, 10×, 40× e 100×." },
  platina: { nome: "Platina", curto: "Platina", texto: "Mesa onde se apoia a lâmina com o material. Tem um orifício central por onde passa a luz." },
  lamina: { nome: "Lâmina", texto: "Placa de vidro com o material a ser observado, que deve ser fino e transparente para a luz atravessar." },
  condensador: { nome: "Condensador e diafragma", curto: "Condensador", texto: "Concentram e regulam a luz que chega à lâmina." },
  luz: { nome: "Fonte de luz", curto: "Luz", texto: "Lâmpada (ou espelho) que ilumina o material por baixo. O microscópio óptico usa luz visível." },
  parafusos: { nome: "Parafusos macrométrico e micrométrico", curto: "Parafusos", texto: "Ajustam o foco subindo ou descendo a platina: o macrométrico faz ajustes grossos; o micrométrico, ajustes finos." },
  estrutura: { nome: "Braço, tubo e base", texto: "Sustentam as partes ópticas. O tubo liga a ocular às objetivas." },
  cortica: { nome: "Células da cortiça", texto: "Hooke viu pequenas cavidades vazias na cortiça, em 1665, e as chamou de células. Eram as paredes de células vegetais mortas." },
};

const PASSOS = [
  { titulo: "O microscópio óptico", texto: "Gire o modelo e toque nas partes. Ele usa luz e um conjunto de lentes para ampliar a imagem.", cam: [7, 4.5, 12], olhar: [0, 3.3, 0] },
  { titulo: "1. O caminho da luz", texto: "A luz sai da fonte, é concentrada pelo condensador, atravessa o material na lâmina e passa pela objetiva e pela ocular até o olho. Por isso o material precisa ser fino e transparente.", cam: [8, 4.2, 9], olhar: [0.6, 3.4, 0] },
  { titulo: "2. Aumento total", texto: "O aumento total é a multiplicação dos aumentos das lentes: ocular 10× com objetiva 40× dá 400×. O revólver gira para trocar a objetiva.", cam: [5.5, 5.8, 8], olhar: [0.6, 4.9, 0] },
  { titulo: "3. Focalizando", texto: "Os parafusos sobem ou descem a platina até a imagem ficar nítida. Comece com a objetiva de menor aumento e use o macrométrico; depois, o micrométrico.", cam: [-6.5, 3.6, 7.5], olhar: [0, 2.6, 0] },
  { titulo: "4. O que Hooke viu", texto: "Em 1665, Robert Hooke observou cortes de cortiça e viu pequenas cavidades, que chamou de células. Era o começo do caminho até a teoria celular.", cam: [0, 12, 7], olhar: [0, 6.5, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["ocular", "objetiva", "platina", "condensador", "luz", "parafusos"],
  passos: PASSOS,
  rotuloComecar: "Usar o microscópio ›",
  distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const mCorpo = mat(0xeeeef6), mEsc = mat(CORES.preto, { roughness: 0.6 }), mRoxo = mat(CORES.roxo), mMetal = mat(0xb8bcc8, { metalness: 0.5, roughness: 0.3 });
    const mVidro = mat(0xbfe9ff, { transparent: true, opacity: 0.55 }), mLuz = mat(0xfff2a8, { emissive: 0xffd84a, emissiveIntensity: 0.9 });
    const mic = new THREE.Group();
    cena.add(mic);
    const caixa = (w, h, d, m, x, y, z, parte) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); mic.add(marcar(b, parte)); return b; };
    const cil = (r, h, m, x, y, z, parte, seg = 24) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); c.position.set(x, y, z); mic.add(marcar(c, parte)); return c; };

    // base e braço
    caixa(3.2, 0.4, 2.4, mCorpo, 0, 0.2, 0, "estrutura");
    caixa(0.6, 4.6, 0.8, mCorpo, -1.1, 2.5, 0, "estrutura");
    const braco = tubo([-1.1, 4.6, 0], [0, 5.3, 0], 0.32, mCorpo); mic.add(marcar(braco, "estrutura"));
    // fonte de luz e condensador
    const lamp = cil(0.38, 0.25, mLuz, 0.3, 0.55, 0, "luz");
    cil(0.42, 0.35, mEsc, 0.3, 1.75, 0, "condensador");
    // platina (sobe e desce)
    const plat = new THREE.Group(); mic.add(plat);
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 2), mEsc); plat.add(marcar(mesa, "platina"));
    const lam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.55), mVidro); lam.position.y = 0.11; plat.add(marcar(lam, "lamina"));
    plat.position.set(0.3, 2.2, 0);
    // tubo, ocular
    cil(0.34, 2.0, mCorpo, 0.3, 5.0, 0, "estrutura");
    const ocu = cil(0.24, 0.9, mEsc, 0.3, 6.4, 0, "ocular");
    // revólver com objetivas
    const rev = new THREE.Group(); rev.position.set(0.3, 3.9, -0.32); mic.add(rev);
    const disco = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.22, 28), mMetal); rev.add(marcar(disco, "objetiva"));
    const objs = [0.9, 1.1, 1.35].map((h, i) => {
      const a = (i / 3) * Math.PI * 2;
      const o = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, h, 18), i === 2 ? mRoxo : mMetal);
      o.position.set(Math.sin(a) * 0.32, -h / 2 - 0.05, Math.cos(a) * 0.32);
      rev.add(marcar(o, "objetiva"));
      return o;
    });
    // parafusos
    const paraf = [];
    for (const [r, y] of [[0.42, 1.6], [0.26, 1.6]]) for (const z of [-0.55, 0.55]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.18, 20), r > 0.3 ? mRoxo : mat(CORES.menta, { emissive: 0x0f3b2f }));
      p.rotation.x = Math.PI / 2; p.position.set(-1.1, y + (r > 0.3 ? 0 : 0), z * (r > 0.3 ? 1 : 1.35));
      mic.add(marcar(p, "parafusos")); paraf.push(p);
    }
    // feixe de luz
    const feixe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 6.1, 12), mat(0xfff2a8, { emissive: 0xffd84a, emissiveIntensity: 1.2, transparent: true, opacity: 0.55 }));
    feixe.position.set(0.3, 3.7, 0); mic.add(feixe);
    const fotons = [0, 1, 2, 3].map(() => { const f = junta([0, 0, 0], 0.12, mLuz); mic.add(f); return f; });
    // rótulos
    const R = (t, cor, x, y, z, alt = 0.34) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); mic.add(r); return r; };
    const rotCaminho = [R("ocular", "#3815E8", 1.5, 6.4, 0), R("objetiva", "#3815E8", 1.6, 3.4, 0), R("lâmina", "#1C8D70", 1.9, 2.4, 0), R("condensador", "#141414", 1.9, 1.75, 0), R("luz", "#E07A00", 1.3, 0.6, 0)];
    const rotAum = [R("10×", "#3815E8", 1.1, 6.6, 0, 0.42), R("40×", "#1C8D70", 1.2, 3.3, 0, 0.42), R("10 × 40 = 400×", "#3815E8", 0.3, 7.5, 0, 0.5)];
    const rotFoco = R("↕ foco", "#1C8D70", -1.1, 3.2, 1.1, 0.4);

    // ---- cortiça (Hooke) ----
    const cort = new THREE.Group(); cort.position.set(0, 6.5, 0); cena.add(cort);
    const mPar = mat(0xb07a45, { roughness: 0.8 });
    for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) {
      const x = i * 0.9 + (j % 2 ? 0.45 : 0), z = j * 0.78;
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 6, 1, true), mPar);
      h.position.set(x, 0, z); h.rotation.y = Math.PI / 6; cort.add(marcar(h, "cortica"));
    }
    const rotCort = rotulo("células da cortiça", { cor: "#B07A45", altura: 0.45 }); rotCort.position.set(0, 1.1, 0); cort.add(rotCort);

    return {
      animar(dt, passo, t) {
        mic.visible = passo <= 3;
        cort.visible = passo === 4;
        const luzOn = passo === 1;
        feixe.visible = luzOn;
        fotons.forEach((f, i) => { f.visible = luzOn; const s = ((t * 0.5 + i / 4) % 1); f.position.set(0.3, 0.7 + s * 6.1, 0); });
        rotCaminho.forEach((r) => (r.visible = luzOn));
        rotAum.forEach((r, i) => (r.visible = passo === 2 && (i < 2 || t > 1.6)));
        // revólver: gira até a objetiva de 40× (roxa) ficar sob o tubo
        const alvoRev = passo === 2 ? -(2 / 3) * Math.PI * 2 : 0;
        rev.rotation.y += (alvoRev - rev.rotation.y) * Math.min(1, dt * 3);
        rotFoco.visible = passo === 3;
        const dy = passo === 3 ? Math.sin(t * 1.6) * 0.35 : 0;
        plat.position.y = 2.2 + dy;
        paraf.forEach((p) => (p.rotation.y = passo === 3 ? Math.sin(t * 1.6) * 2 : 0));
        if (passo === 4) cort.rotation.y = Math.sin(t * 0.3) * 0.3;
      },
    };
  },
});
