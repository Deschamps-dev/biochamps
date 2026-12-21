// Ficha interativa: mosaico fluido e transportes através da membrana plasmática
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  bicamada: { nome: "Bicamada de fosfolipídios", curto: "Fosfolipídios", texto: "Cabeças hidrofílicas voltadas para a água e caudas hidrofóbicas no meio. Os fosfolipídios se movem lateralmente: a membrana é fluida." },
  canal: { nome: "Proteína canal", curto: "Canal", texto: "Forma um túnel por onde passam íons ou água (aquaporinas), a favor do gradiente." },
  carreadora: { nome: "Proteína carreadora", curto: "Carreadora", texto: "Liga-se à substância e muda de forma para passá-la de um lado ao outro, como na difusão facilitada da glicose." },
  bomba: { nome: "Bomba de sódio e potássio", curto: "Bomba Na⁺/K⁺", texto: "Proteína de transporte ativo: gasta ATP para levar 3 Na⁺ para fora e 2 K⁺ para dentro, contra o gradiente." },
  glicocalix: { nome: "Glicocálix", curto: "Glicocálix", texto: "Carboidratos ligados a proteínas e lipídios na face externa. Atua no reconhecimento entre células." },
  o2: { nome: "Gás oxigênio (O₂)", texto: "Molécula pequena e apolar: atravessa diretamente a bicamada por difusão simples." },
  glicose: { nome: "Glicose", texto: "Molécula polar e grande demais para atravessar a bicamada: precisa de proteína carreadora (difusão facilitada)." },
  agua: { nome: "Água", texto: "Na osmose, a água passa para o lado com mais soluto (hipertônico). As aquaporinas facilitam sua passagem." },
  soluto: { nome: "Soluto", texto: "Partículas dissolvidas que não atravessam a membrana. O lado com mais soluto é o hipertônico." },
  ions: { nome: "Íons Na⁺ e K⁺", texto: "Roxo: sódio (Na⁺). Verde: potássio (K⁺). A bomba mantém mais Na⁺ fora e mais K⁺ dentro da célula." },
  vesicula: { nome: "Vesícula", texto: "Bolsa de membrana. Na exocitose, ela se funde à membrana plasmática e libera seu conteúdo para fora da célula." },
};

const PASSOS = [
  { titulo: "O mosaico fluido", texto: "Uma bicamada de fosfolipídios com proteínas espalhadas, como peças de um mosaico. Em cima, o meio externo; embaixo, o citoplasma.", cam: [0, 4, 15], olhar: [0, 0, 0] },
  { titulo: "1. Difusão simples", texto: "O O₂ está mais concentrado fora da célula e atravessa a bicamada sozinho, do lado mais concentrado para o menos concentrado. Não gasta energia.", cam: [-2, 3, 14.5], olhar: [-1.5, 0, 0] },
  { titulo: "2. Difusão facilitada", texto: "A glicose não atravessa a bicamada. Uma proteína carreadora a transporta a favor do gradiente, ainda sem gastar ATP.", cam: [3.5, 2, 12], olhar: [2.4, 0, 0] },
  { titulo: "3. Osmose", texto: "Embaixo há mais soluto (meio hipertônico). A água passa pela membrana, por canais chamados aquaporinas, do lado com menos soluto para o lado com mais soluto.", cam: [-3, 2, 13], olhar: [-2.4, 0, 0] },
  { titulo: "4. Transporte ativo", texto: "A bomba de sódio e potássio quebra 1 ATP e, com essa energia, leva 3 Na⁺ para fora e 2 K⁺ para dentro, contra o gradiente de concentração.", cam: [1, 2, 11.5], olhar: [0, 0, 0] },
  { titulo: "5. Exocitose", texto: "Uma vesícula vinda do citoplasma se funde à membrana e libera seu conteúdo para fora. No caminho inverso, a endocitose, a membrana envolve partículas e forma vesículas para dentro.", cam: [-3, 1.5, 12.5], olhar: [-3, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["bicamada", "canal", "carreadora", "bomba", "glicocalix"],
  passos: PASSOS,
  rotuloComecar: "Ver os transportes ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const mCab = mat(CORES.menta, { emissive: 0x0f3b2f }), mCau = mat(0xf2c94c);
    const mCanal = mat(CORES.roxo), mCarr = mat(0x9a6cff), mBomba = mat(CORES.laranja), mGlic = mat(0xff7eb6);
    const mem = new THREE.Group(); cena.add(mem);
    const proteinas = { canal: -2.4, carreadora: 2.4, bomba: 0 };
    const livre = (x, z) => Object.values(proteinas).every((px) => Math.hypot(x - px, z) > 0.9) && Math.hypot(x + 3.8, z) > 0.8;
    for (let x = -6; x <= 6; x++) for (let z = -2; z <= 2; z++) for (const lado of [1, -1]) {
      const px = x * 0.8, pz = z * 0.8;
      if (!livre(px, pz)) continue;
      const cab = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 9), mCab);
      cab.position.set(px, lado * 1.25, pz); mem.add(marcar(cab, "bicamada"));
      for (const dx of [-0.11, 0.11]) mem.add(marcar(tubo([px + dx, lado * 0.95, pz], [px + dx, lado * 0.1, pz], 0.06, mCau), "bicamada"));
    }
    // proteína canal (anel de cilindros)
    const canal = new THREE.Group(); canal.position.x = proteinas.canal; mem.add(canal);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 3, 12), mCanal); c.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42); canal.add(marcar(c, "canal")); }
    // carreadora (duas metades que abrem e fecham)
    const carr = new THREE.Group(); carr.position.x = proteinas.carreadora; mem.add(carr);
    const metades = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 2, 6, 14), mCarr); m.position.x = s * 0.35; carr.add(marcar(m, "carreadora")); return m; });
    // bomba
    const bomba = new THREE.Group(); mem.add(bomba);
    const corpoB = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 3.1, 20), mBomba); bomba.add(marcar(corpoB, "bomba"));
    // glicocálix: correntes de esferas sobre proteínas
    const mG = mat(0xff7eb6, { emissive: 0x3a0f22 });
    for (const [x, z] of [[-2.4, 0.2], [0, 0.2], [2.4, 0.2], [-0.8, 1.6], [3.4, -1.4], [-4.8, 0.8]]) {
      let p = [x, 1.55, z];
      for (let i = 0; i < 4; i++) { const q = [p[0] + (i % 2 ? 0.18 : -0.18), p[1] + 0.32, p[2]]; mem.add(marcar(tubo(p, q, 0.04, mG), "glicocalix")); const s = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), mG); s.position.set(...q); mem.add(marcar(s, "glicocalix")); p = q; }
    }
    const Rot = (t, cor, x, y, z = 0, alt = 0.48) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    Rot("meio externo", "#4AA3FF", 0, 3.6, -1.8, 0.55); Rot("citoplasma", "#4AA3FF", 0, -3.6, -1.8, 0.55);

    // partículas
    const grupo = (n, fazer) => Array.from({ length: n }, (_, i) => { const m = fazer(i); cena.add(m); return m; });
    const bola = (r, m, parte) => marcar(new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), m), parte);
    const mO = mat(0xe5484d);
    const o2 = grupo(14, () => { const g = new THREE.Group(); g.add(bola(0.16, mO, "o2")); const b = bola(0.16, mO, "o2"); b.position.x = 0.24; g.add(b); g.userData = { x: -5 + Math.random() * 6, z: -1.6 + Math.random() * 3.2, f: Math.random() }; return g; });
    const glic = grupo(5, (i) => { const g = marcar(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 6), mGlic), "glicose"); g.userData = { f: i / 5 }; return g; });
    const mA = mat(0x4aa3ff), mS = mat(0x7a3fd1);
    const agua = grupo(12, (i) => { const g = bola(0.15, mA, "agua"); g.userData = { f: i / 12 }; return g; });
    const solutos = grupo(16, (i) => { const g = bola(0.3, mS, "soluto"); g.userData = { y: i < 4 ? 2.6 + Math.random() : -2.6 - Math.random(), x: -4.6 + Math.random() * 4.4, z: -1.6 + Math.random() * 3.2 }; return g; });
    const mNa = mat(0x7a3fd1, { emissive: 0x1d0a40 }), mK = mat(CORES.verde);
    const na = grupo(3, () => bola(0.22, mNa, "ions")), k = grupo(2, () => bola(0.26, mK, "ions"));
    const rNa = Rot("3 Na⁺", "#7A3FD1", 1.3, 3.2, 0, 0.42), rK = Rot("2 K⁺", "#1C8D70", 1.3, -3.2, 0, 0.42), rATP = Rot("ATP → ADP + Pi", "#E07A00", -1.8, -2.4, 0.8, 0.4);
    const rHipo = Rot("menos soluto", "#141414", -2.5, 4.4, 0, 0.4), rHiper = Rot("mais soluto", "#141414", -2.5, -4.4, 0, 0.4);
    const ves = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 16), mat(CORES.menta, { emissive: 0x0f3b2f, transparent: true, opacity: 0.6 }));
    cena.add(marcar(ves, "vesicula"));
    const carga = grupo(6, () => bola(0.13, mGlic, "vesicula"));

    return {
      animar(dt, passo, t) {
        mem.children.forEach((c) => { if (c.userData.parte === "bicamada") c.position.x += Math.sin(t * 2 + c.position.z * 3) * 0.0008; });
        // difusão simples
        o2.forEach((g) => {
          g.visible = passo === 1;
          if (!g.visible) return;
          const s = (t * 0.18 + g.userData.f) % 1;
          g.position.set(g.userData.x, 4 - s * 8, g.userData.z);
          if (s < 0.02) { g.userData.x = -5 + Math.random() * 6; }
        });
        // difusão facilitada
        glic.forEach((g) => {
          g.visible = passo === 2;
          if (!g.visible) return;
          const s = (t * 0.2 + g.userData.f) % 1;
          const y = 4 - s * 8, dentro = Math.abs(y) < 1.6;
          g.position.set(proteinas.carreadora + (dentro ? 0 : (g.userData.f - 0.5) * 2), y, dentro ? 0 : 1.2 * Math.sin(g.userData.f * 9));
          g.rotation.x = t;
        });
        const abrir = passo === 2 ? 0.12 * (1 + Math.sin(t * 3)) : 0;
        metades.forEach((m, i) => (m.position.x = (i ? 1 : -1) * (0.35 + abrir)));
        // osmose
        agua.forEach((g) => {
          g.visible = passo === 3;
          if (!g.visible) return;
          const s = (t * 0.22 + g.userData.f) % 1;
          g.position.set(proteinas.canal + Math.sin(g.userData.f * 20) * (Math.abs(4 - s * 8) > 1.6 ? 1 : 0.1), 4 - s * 8, Math.cos(g.userData.f * 20) * (Math.abs(4 - s * 8) > 1.6 ? 1 : 0.1));
        });
        solutos.forEach((g) => { g.visible = passo === 3; g.position.set(g.userData.x, g.userData.y + Math.sin(t + g.userData.x) * 0.1, g.userData.z); });
        rHipo.visible = rHiper.visible = passo === 3;
        // bomba
        const fase = passo === 4 ? (t % 4) / 4 : 0;
        na.forEach((g, i) => { g.visible = passo === 4; g.position.set(-0.25 + i * 0.25, -2.6 + suave(limitar(fase * 1.6)) * 5.2, 0.9); });
        k.forEach((g, i) => { g.visible = passo === 4; g.position.set(-0.15 + i * 0.3, 2.6 - suave(limitar(fase * 1.6 - 0.4)) * 5.2, -0.9); });
        rNa.visible = rK.visible = rATP.visible = passo === 4;
        if (passo === 4) corpoB.material.emissive.setHex(fase < 0.25 ? 0x6b3a00 : 0x000000);
        // exocitose
        ves.visible = passo === 5;
        const e = passo === 5 ? (t % 5) / 5 : 0;
        const sub = suave(limitar(e / 0.5));
        ves.position.set(-3.8, -3.6 + sub * 2.6, 0);
        ves.scale.setScalar(passo === 5 ? Math.max(0.001, 1 - suave(limitar((e - 0.5) / 0.2))) : 1);
        carga.forEach((g, i) => {
          g.visible = passo === 5;
          const sai = suave(limitar((e - 0.55) / 0.4));
          const a = (i / 6) * Math.PI * 2;
          g.position.set(-3.8 + Math.cos(a) * (0.3 + sai * 1.2), ves.position.y + Math.sin(a) * 0.25 + sai * 3, Math.sin(a) * 0.3);
        });
        mem.rotation.y = passo === 0 ? Math.sin(t * 0.3) * 0.2 : mem.rotation.y * 0.95;
      },
    };
  },
});
