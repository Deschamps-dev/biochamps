// Ficha interativa: DNA recombinante. Plasmídeo + gene humano da insulina → bactéria transgênica
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  bacteria: { nome: "Bactéria", texto: "Célula procariótica que se divide rápido. É a fábrica que vai ler o gene e montar a proteína." },
  cromossomo: { nome: "Cromossomo bacteriano", curto: "Cromossomo", texto: "DNA circular principal da bactéria. Ele não é alterado neste processo." },
  plasmideo: { nome: "Plasmídeo", texto: "DNA circular pequeno, separado do cromossomo. Serve de vetor: carrega o gene novo para dentro da célula." },
  gene: { nome: "Gene humano da insulina", curto: "Gene da insulina", texto: "Trecho de DNA com a receita da insulina, sem íntrons, porque a bactéria não consegue retirá-los." },
  enzima: { nome: "Enzima de restrição", texto: "A tesoura: reconhece uma sequência de bases e corta o DNA ali. A mesma enzima corta o plasmídeo e o gene." },
  ligase: { nome: "DNA ligase", texto: "A cola: une as pontas do gene às do plasmídeo." },
  insulina: { nome: "Insulina", texto: "Hormônio que reduz a glicose no sangue. A proteína feita pela bactéria é igual à humana." },
};

const PASSOS = [
  { titulo: "Bactéria que faz insulina", texto: "Uma bactéria com seu plasmídeo e, ao lado, o gene humano da insulina. Gire e toque em cada parte.", cam: [0.8, 2, 9], olhar: [0.6, 0, 0] },
  { titulo: "1. Cortar com a mesma enzima", texto: "A enzima de restrição corta o plasmídeo e as pontas do gene na mesma sequência. As pontas que sobram são complementares.", cam: [2.4, 0.6, 6.6], olhar: [2.4, 0.1, 0] },
  { titulo: "2. Colar com a DNA ligase", texto: "O gene se encaixa no espaço aberto e a DNA ligase une as pontas. Está pronto o DNA recombinante.", cam: [2.4, 0.4, 5.6], olhar: [2.4, 0, 0] },
  { titulo: "3. Devolver à bactéria", texto: "O plasmídeo com o gene humano entra na bactéria. Ela agora é transgênica.", cam: [-1, 1.2, 8.5], olhar: [-0.8, 0, 0] },
  { titulo: "4. Multiplicar", texto: "Cada divisão copia também o plasmídeo. Em poucas horas, uma bactéria vira milhões, todas com o gene.", cam: [0, 1.5, 11.5], olhar: [0, 0, 0] },
  { titulo: "5. Produzir insulina", texto: "As bactérias leem o gene e fabricam a proteína, que é extraída, purificada e vira remédio.", cam: [0, 1.2, 11], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["bacteria", "cromossomo", "plasmideo", "gene", "enzima", "ligase", "insulina"],
  passos: PASSOS,
  rotuloComecar: "Montar o DNA ›",
  distMin: 2.5, distMax: 30,
  envolventes: ["bacteria"],
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, alt = 0.34) => { const r = rotulo(t, { cor, altura: alt }); cena.add(r); return r; };
    const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    const ROXO = 0x3815e8, LAR = 0xe07a00;
    const BRECHA = 1.1; // abertura do plasmídeo, em radianos

    // trecho de dupla fita em arco (raio r, de a0 até a1)
    function arco(r, a0, a1, cor, chave) {
      const g = new THREE.Group();
      class C extends THREE.Curve { constructor(s) { super(); this.s = s; } getPoint(t) { const a = a0 + (a1 - a0) * t, f = a * 9 + this.s * Math.PI, d = 0.075; return V(Math.cos(a) * (r + Math.cos(f) * d), Math.sin(a) * (r + Math.cos(f) * d), Math.sin(f) * d); } }
      const n = Math.max(24, Math.round(Math.abs(a1 - a0) * 40));
      [0, 1].forEach((s) => g.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(new C(s), n, 0.035, 8), mat(cor)), chave)));
      const np = Math.round(Math.abs(a1 - a0) * 9);
      for (let i = 0; i <= np; i++) {
        const t = i / np, p = new C(0).getPoint(t), q = new C(1).getPoint(t), d = q.clone().sub(p);
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, Math.max(0.01, d.length()), 6), mat(0xc9c6e8));
        b.position.copy(p).add(q).multiplyScalar(0.5); b.quaternion.setFromUnitVectors(V(0, 1), d.normalize()); g.add(b);
      }
      return g;
    }
    const RAIO = 0.95, a0 = Math.PI / 2 - BRECHA / 2, a1 = Math.PI / 2 + BRECHA / 2;

    // ===== plasmídeo aberto + tampa (trecho que fecha o anel antes do corte)
    const plas = new THREE.Group(); cena.add(plas);
    plas.add(arco(RAIO, a1, a0 + Math.PI * 2, ROXO, "plasmideo"));
    const tampa = arco(RAIO, a0, a1, ROXO, "plasmideo"); plas.add(tampa);
    const gene = arco(RAIO, a0, a1, LAR, "gene"); cena.add(gene);

    // ===== enzimas (tesouras) e ligases
    const tesoura = () => { const g = new THREE.Group(); const m = mat(0x1c8d70); [-1, 1].forEach((s) => { const c = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.075, 10, 20, Math.PI * 1.2), m); c.rotation.z = s > 0 ? -0.3 : Math.PI - 0.3; c.position.x = s * 0.12; g.add(c); }); return cena.add(marcar(g, "enzima")), g; };
    const tes = [tesoura(), tesoura()];
    const ligs = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), mat(0x3effb6, { transparent: true, opacity: 0.75 })); cena.add(marcar(m, "ligase")); return m; });

    // ===== bactérias
    function fazBacteria(completa) {
      const g = new THREE.Group();
      const c = new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 1.7, 14, 32), mat(0x9fd8c4, { transparent: true, opacity: 0.28, depthWrite: false })); c.rotation.z = Math.PI / 2; g.add(marcar(c, "bacteria"));
      const pts = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; return V(-0.55 + Math.cos(a) * 0.6 + Math.sin(a * 7) * 0.14, Math.sin(a) * 0.5 + Math.cos(a * 8) * 0.12, Math.sin(a * 5) * 0.2); });
      g.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 160, 0.035, 6, true), mat(0x7a6ad8)), "cromossomo"));
      if (completa) {
        const p = new THREE.Group();
        p.add(marcar(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 8, 40, Math.PI * 2 - 1.1), mat(ROXO)), "plasmideo"));
        const o = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 8, 14, 1.1), mat(LAR)); o.rotation.z = Math.PI * 2 - 1.1; p.add(marcar(o, "gene"));
        p.position.x = 0.85; g.add(p);
      }
      for (let i = 0; i < 14; i++) { const a = i * 2.4, x = -1.1 + (i / 13) * 2.2; const f = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 5), mat(0x6fb79f)); f.position.set(x, Math.cos(a) * 1.15, Math.sin(a) * 1.15); f.quaternion.setFromUnitVectors(V(0, 1), V(0, Math.cos(a), Math.sin(a))); g.add(f); }
      cena.add(g); return g;
    }
    const mae = fazBacteria(false);
    const filhas = Array.from({ length: 8 }, () => fazBacteria(true));
    const alvos = [[-3, 1.4], [3, 1.4], [-3, -1.4], [3, -1.4], [0, 1.4], [0, -1.4], [-0.01, 3.2], [0.01, -3.2]];

    // ===== insulina
    const ins = Array.from({ length: 48 }, (_, i) => { const g = new THREE.Group(); [[0, 0], [0.09, 0.05], [0.03, -0.09]].forEach(([x, y]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mat(0xffc93c)); s.position.set(x, y, 0); g.add(s); }); marcar(g, "insulina"); cena.add(g); return g; });

    const rBac = R("bactéria", "#1C8D70"), rPla = R("plasmídeo", "#3815E8"), rGen = R("gene humano da insulina", "#E07A00"), rEnz = R("enzima de restrição", "#1C8D70", 0.26), rLig = R("DNA ligase", "#0D8A63", 0.26), rRec = R("DNA recombinante", "#3815E8"), rIns = R("insulina", "#B8860B");

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        const corte = passo === 1 ? suave(limitar((T - 1.6) / 1.4)) : passo > 1 ? 1 : 0;
        const cola = passo === 2 ? suave(limitar((T - 0.6) / 1.8)) : passo > 2 ? 1 : 0;
        const entra = passo === 3 ? suave(limitar((T - 0.8) / 2.6)) : passo > 3 ? 1 : 0;

        // plasmídeo: começa dentro da bactéria (passo 0), vai à bancada (1 e 2) e volta (3)
        const bx = -2.6, dentro = V(bx + 0.85, 0, 0), banca = V(2.4, -0.2, 0);
        plas.visible = passo <= 3;
        const f = passo === 0 ? 0 : passo === 1 ? suave(limitar(T / 1.2)) : passo === 2 ? 1 : 1 - entra;
        plas.position.lerpVectors(dentro, banca, f); plas.position.y += Math.sin(f * Math.PI) * 1.3;
        plas.scale.setScalar(0.42 + f * 0.58);
        plas.rotation.z = passo === 0 ? T * 0.3 : passo === 3 ? entra * Math.PI * 2 : 0;
        tampa.visible = corte < 1; tampa.position.set(0, corte * 0.9, 0); tampa.scale.setScalar(1 - corte * 0.5);

        // gene: longe, depois encaixado
        gene.visible = passo <= 3;
        if (passo < 2) { gene.position.set(2.4, 0.7 + (passo === 1 ? 0.35 : 0), 0); gene.rotation.z = 0; gene.scale.setScalar(1); }
        if (passo === 2) { gene.position.set(2.4, -0.2 + (1 - cola) * 1.25, 0); gene.rotation.z = 0; gene.scale.setScalar(1); }
        if (passo === 3) { gene.position.copy(plas.position); gene.rotation.z = plas.rotation.z; gene.scale.copy(plas.scale); }

        // tesouras sobre as duas pontas da brecha
        tes.forEach((g, i) => { const a = i ? a1 : a0; g.visible = passo === 1; g.position.set(2.4 + Math.cos(a) * RAIO, -0.2 + Math.sin(a) * RAIO, 0.15 + corte * 0.9); g.scale.setScalar(1 + 0.25 * Math.sin(T * 6) * (1 - corte)); g.rotation.z = Math.sin(T * 6) * 0.3; });
        ligs.forEach((m, i) => { const a = i ? a1 : a0; m.visible = passo === 2; m.position.set(2.4 + Math.cos(a) * RAIO, -0.2 + Math.sin(a) * RAIO, 1.4 - 1.4 * suave(limitar((T - 2) / 1))); m.scale.setScalar(1 + 0.15 * Math.sin(T * 5)); });

        mae.visible = passo <= 3; mae.position.set(bx, 0, 0); mae.rotation.x = Math.sin(T * 0.7) * 0.12;

        // multiplicação: 1 → 2 → 4 → 8
        const fase = passo === 4 ? limitar(T / 5) * 3 : passo > 4 ? 3 : 0;
        filhas.forEach((g, i) => {
          g.visible = passo >= 4;
          const nasce = i === 0 ? 0 : i === 1 ? 0 : i < 4 ? 1 : 2;
          const u = suave(limitar(fase - nasce)), orig = i === 0 ? [0, 0] : i === 1 ? [0, 0] : alvos[i % 2];
          const prim = alvos[i];
          g.position.set(orig[0] + (prim[0] - orig[0]) * u, orig[1] + (prim[1] - orig[1]) * u, 0);
          if (i > 1 && u === 0) g.visible = false;
          g.scale.setScalar(0.72); g.rotation.x = Math.sin(T * 0.8 + i) * 0.15;
        });

        ins.forEach((g, i) => {
          g.visible = passo === 5 || (passo === 0 && i < 5);
          if (passo === 0) { g.position.set(4.6 + (i % 3) * 0.32, -1.4 + Math.floor(i / 3) * 0.32, 0); g.rotation.z = T + i; return; }
          const b = alvos[i % 8], u = ((T * 0.22 + (i * 0.37) % 1) % 1), a = i * 2.1;
          g.position.set(b[0] + Math.cos(a) * (0.3 + u * 1.5), b[1] + Math.sin(a) * (0.2 + u * 1.1), 0.4 + u * 1.2); g.scale.setScalar(limitar(u * 4) * limitar((1 - u) * 4) + 0.01); g.rotation.z = T + i;
        });

        rBac.visible = passo === 0; rBac.position.set(bx, 1.6, 0);
        rPla.visible = passo <= 1; rPla.position.set(passo === 0 ? bx + 0.85 : 2.4, passo === 0 ? -0.75 : -0.25, passo === 0 ? 0.9 : 0.2); rPla.scale.y = passo === 0 ? 0.26 : 0.34; rPla.scale.x = rPla.scale.y * (rPla.userData.asp ??= rPla.scale.x / 0.34);
        rGen.visible = passo <= 1; rGen.position.set(2.4, passo === 0 ? 2.15 : 2.6, 0);
        rEnz.visible = passo === 1; rEnz.position.set(4.15, 0.75, 0.3);
        rLig.visible = passo === 2; rLig.position.set(3.7, 0.95, 0.3);
        rRec.visible = passo === 2 && T > 3; rRec.position.set(2.4, -0.2, 0.2); rRec.scale.y = 0.24; rRec.scale.x = 0.24 * (rRec.userData.asp ??= rRec.scale.x / 0.34);
        rIns.visible = passo === 0 || passo === 5; rIns.position.set(passo === 0 ? 4.9 : 0, passo === 0 ? -0.6 : 0, passo === 0 ? 0 : 1.6);
      },
    };
  },
});
