// Ficha interativa: a célula e as características dos seres vivos
import { iniciarFicha, CORES, limitar, suave } from "./palco.js";

const PARTES = {
  membrana: { nome: "Membrana plasmática", curto: "Membrana", texto: "Envolve a célula e controla o que entra e o que sai dela." },
  citoplasma: { nome: "Citoplasma", curto: "Citoplasma", texto: "Região entre a membrana e o núcleo. Ali ficam as organelas e acontecem muitas reações do metabolismo." },
  nucleo: { nome: "Núcleo", curto: "Núcleo", texto: "Guarda o material genético (DNA). Só existe nas células eucarióticas." },
  dna: { nome: "DNA", curto: "DNA", texto: "Guarda as instruções genéticas que controlam a célula e que passam para os descendentes." },
  mitocondria: { nome: "Mitocôndria", curto: "Mitocôndria", texto: "Organela onde a glicose é quebrada com gás oxigênio, liberando energia para a célula (respiração celular)." },
  ribossomo: { nome: "Ribossomos", curto: "Ribossomos", texto: "Pequenas estruturas que unem aminoácidos e produzem proteínas." },
  bacteria: { nome: "Bactéria (célula procariótica)", texto: "Não tem núcleo: o DNA fica solto no citoplasma. Bactérias e arqueas são procariontes." },
  tecido: { nome: "Tecido", texto: "Conjunto de células especializadas que trabalham juntas, como as do revestimento da pele." },
  glicose: { nome: "Glicose", texto: "Açúcar que fornece energia. Nas mitocôndrias, ela é quebrada e a energia é liberada." },
};

const PASSOS = [
  { titulo: "A célula eucariótica", texto: "A célula é a unidade básica dos seres vivos. Gire o modelo com o dedo e toque nas partes.", cam: [0, 2.2, 7.4], olhar: [0, 0, 0] },
  { titulo: "1. Organização celular", texto: "Todo ser vivo é formado por células. Ao lado está uma bactéria: célula procariótica, sem núcleo, com o DNA solto no citoplasma. A célula eucariótica tem núcleo e organelas.", cam: [2.2, 2.4, 9.6], olhar: [1.8, 0, 0] },
  { titulo: "2. Metabolismo", texto: "Nas mitocôndrias, a glicose é quebrada e libera energia: é o catabolismo. Nos ribossomos, aminoácidos se unem e formam proteínas: é o anabolismo.", cam: [1.5, 1.6, 5.6], olhar: [0.4, 0, 0] },
  { titulo: "3. Hereditariedade", texto: "O DNA fica no núcleo e guarda as instruções que controlam a célula. Na reprodução, essas instruções passam para as novas células.", cam: [-0.8, 0.8, 3.6], olhar: [-0.4, 0.1, 0] },
  { titulo: "4. Reprodução e crescimento", texto: "A célula duplica o seu DNA e se divide em duas. Nos seres unicelulares, essa divisão é a própria reprodução. Nos multicelulares, ela faz o corpo crescer.", cam: [0, 2.6, 11], olhar: [0, 0, 0] },
  { titulo: "5. Do tecido ao organismo", texto: "Células especializadas que trabalham juntas formam um tecido. Tecidos formam órgãos, órgãos formam sistemas e os sistemas formam o organismo.", cam: [0, 12, 8], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["membrana", "nucleo", "dna", "mitocondria", "ribossomo", "citoplasma"],
  passos: PASSOS,
  envolventes: ["membrana", "nucleo"],
  soBotao: ["citoplasma"],
  rotuloComecar: "Explorar a célula ›",
  distMin: 2.5, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const VERMELHO = 0xe5484d;
    const emaranhado = (n, raio, cor, esp = 0.03) => {
      const pts = [];
      let p = new THREE.Vector3();
      for (let i = 0; i < n; i++) {
        p = p.clone().add(new THREE.Vector3((Math.random() - 0.5) * raio, (Math.random() - 0.5) * raio, (Math.random() - 0.5) * raio));
        if (p.length() > raio) p.setLength(raio * 0.8);
        pts.push(p);
      }
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 8, esp, 6), mat(cor, { emissive: 0x5a0a0c }));
    };

    // ---------- célula eucariótica ----------
    function criarCelula(completa) {
      const g = new THREE.Group();
      const membranaMat = mat(CORES.menta, { transparent: true, opacity: 0.22, roughness: 0.2, depthWrite: false, side: THREE.DoubleSide });
      const membrana = new THREE.Mesh(new THREE.SphereGeometry(2, 48, 32), membranaMat);
      membrana.scale.set(1, 0.8, 1);
      g.add(membrana);
      const citoMat = mat(0xd8fff0, { transparent: true, opacity: 0.12, depthWrite: false });
      const citoplasma = new THREE.Mesh(new THREE.SphereGeometry(1.93, 32, 20), citoMat);
      citoplasma.scale.set(1, 0.8, 1);
      g.add(citoplasma);
      const nucleoMat = mat(CORES.roxo, { transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false });
      const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 24), nucleoMat);
      nucleo.position.set(-0.4, 0.1, 0);
      g.add(nucleo);
      const nucleolo = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), mat(CORES.roxoEsc));
      nucleolo.position.set(-0.25, 0.2, 0.15);
      g.add(nucleolo);
      const dna = emaranhado(46, 0.5, VERMELHO, 0.028);
      dna.position.copy(nucleo.position);
      g.add(dna);
      const mitos = new THREE.Group();
      const posM = [[1.1, 0.5, 0.6], [1.0, -0.6, -0.5], [-0.2, -0.85, 0.9], [0.4, 0.75, -1.0], [-1.4, -0.3, -0.6]];
      posM.forEach(([x, y, z], i) => {
        const m = new THREE.Group();
        const casca = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 8, 16), mat(CORES.laranja, { roughness: 0.5 }));
        casca.rotation.z = Math.PI / 2;
        m.add(casca);
        const cristas = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 20), mat(0xffc27a));
        cristas.position.z = 0.15;
        cristas.scale.set(2.2, 0.9, 1);
        m.add(cristas);
        m.position.set(x, y, z);
        m.rotation.set(i, i * 1.7, i * 0.6);
        mitos.add(m);
      });
      g.add(mitos);
      const ribos = new THREE.Group();
      const geoR = new THREE.SphereGeometry(0.04, 6, 4), matR = mat(CORES.roxoEsc);
      for (let i = 0; i < 90; i++) {
        let v;
        do { v = new THREE.Vector3((Math.random() - 0.5) * 3.4, (Math.random() - 0.5) * 2.6, (Math.random() - 0.5) * 3.4); }
        while (v.x * v.x / 3.2 + v.y * v.y / 2.0 + v.z * v.z / 3.2 > 1 || v.distanceTo(nucleo.position) < 0.85);
        const r = new THREE.Mesh(geoR, matR);
        r.position.copy(v);
        ribos.add(r);
      }
      g.add(ribos);
      if (completa) {
        marcar(membrana, "membrana"); marcar(nucleo, "nucleo"); marcar(nucleolo, "nucleo"); marcar(dna, "dna");
        marcar(mitos, "mitocondria"); marcar(ribos, "ribossomo");
        marcar(citoplasma, "citoplasma");
      }
      return { g, membrana, membranaMat, citoplasma, citoMat, nucleo, nucleoMat, dna, mitos, ribos };
    }
    const C = criarCelula(true);
    cena.add(C.g);

    // cópia usada na divisão
    const C2 = criarCelula(false);
    C2.g.visible = false;
    cena.add(C2.g);

    // ---------- bactéria ----------
    const bacteria = new THREE.Group();
    const bactMat = mat(0xf2b766, { transparent: true, opacity: 0.55, depthWrite: false });
    const bactCorpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 1.3, 10, 24), bactMat);
    bactCorpo.rotation.z = Math.PI / 2;
    bacteria.add(bactCorpo);
    const dnaB = emaranhado(30, 0.32, VERMELHO, 0.022);
    bacteria.add(dnaB);
    for (let i = 0; i < 25; i++) {
      const r = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), mat(CORES.roxoEsc));
      r.position.set((Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5);
      bacteria.add(r);
    }
    bacteria.position.set(4.1, 0, 0);
    cena.add(bacteria);
    marcar(bacteria, "bacteria");

    // ---------- metabolismo: glicose entrando, energia saindo ----------
    const glicoses = new THREE.Group();
    const faiscas = new THREE.Group();
    const alvos = C.mitos.children;
    for (let i = 0; i < 14; i++) {
      const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 6), mat(0xf5d33f, { emissive: 0x3a3000 }));
      const m = alvos[i % alvos.length];
      const ini = m.position.clone().setLength(2.6).add(new THREE.Vector3(0, (Math.random() - 0.5), 0));
      gl.userData = { ini, fim: m.position.clone(), f: i / 14 };
      glicoses.add(gl);
      const fa = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: CORES.menta }));
      fa.userData = { origem: m.position.clone(), dir: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(), f: i / 14 };
      faiscas.add(fa);
    }
    cena.add(glicoses, faiscas);
    marcar(glicoses, "glicose");
    // cadeia de aminoácidos crescendo junto a um ribossomo
    const ribo = C.ribos.children.find((r) => r.position.x > 0.6 && r.position.y > 0.1) ?? C.ribos.children[0];
    const cadeia = new THREE.Group();
    const cores = [0x3815e8, 0x1c8d70, 0xe07a00, 0x3effb6];
    for (let i = 0; i < 9; i++) {
      const a = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), mat(cores[i % 4]));
      a.position.copy(ribo.position).add(new THREE.Vector3(0.11 * (i + 1), Math.sin(i * 0.9) * 0.08, Math.cos(i * 0.9) * 0.05));
      cadeia.add(a);
    }
    cena.add(cadeia);
    marcar(cadeia, "ribossomo");

    // ---------- tecido: prismas hexagonais com núcleo ----------
    const tecido = new THREE.Group();
    const geoHex = new THREE.CylinderGeometry(0.95, 0.95, 0.7, 6);
    const matHex = mat(CORES.menta, { transparent: true, opacity: 0.35, roughness: 0.3, depthWrite: false });
    const bordaHex = new THREE.LineBasicMaterial({ color: CORES.verde });
    const geoN = new THREE.SphereGeometry(0.3, 16, 12), matN = mat(CORES.roxo);
    const dx = 0.95 * Math.sqrt(3), dz = 0.95 * 1.5;
    for (let lin = -3; lin <= 3; lin++) {
      for (let col = -3; col <= 3; col++) {
        const x = col * dx + (lin % 2 ? dx / 2 : 0), z = lin * dz;
        if (x * x + z * z > 30) continue;
        const h = new THREE.Mesh(geoHex, matHex);
        h.rotation.y = Math.PI / 6;
        h.add(new THREE.LineSegments(new THREE.EdgesGeometry(geoHex), bordaHex));
        const n = new THREE.Mesh(geoN, matN);
        h.add(n);
        h.position.set(x, 0, z);
        tecido.add(h);
      }
    }
    tecido.visible = false;
    cena.add(tecido);
    marcar(tecido, "tecido");

    const est = { bact: 0, metab: 0, foco: 0, divide: 0, tecido: 0 };
    return {
      animar(dt, passo, t, k) {
        const alvo = {
          bact: passo === 1 ? 1 : 0,
          metab: passo === 2 ? 1 : 0,
          foco: passo === 3 ? 1 : 0,
          divide: passo === 4 ? limitar((t - 0.6) / 2.6) : passo === 5 ? 1 : 0,
          tecido: passo === 5 ? 1 : 0,
        };
        for (const c of ["bact", "metab", "foco", "tecido"]) est[c] += (alvo[c] - est[c]) * k;
        est.divide = passo === 4 ? alvo.divide : est.divide + (alvo.divide - est.divide) * k;
        const agora = performance.now() / 1000;

        // bactéria ao lado
        bacteria.visible = est.bact > 0.03;
        bacteria.scale.setScalar(Math.max(0.001, est.bact));
        bacteria.rotation.y = agora * 0.4;

        // metabolismo
        glicoses.visible = faiscas.visible = est.metab > 0.05;
        glicoses.children.forEach((g) => {
          const f = (g.userData.f + agora * 0.3) % 1;
          g.position.lerpVectors(g.userData.ini, g.userData.fim, suave(f));
          g.scale.setScalar(est.metab * (1 - f * 0.6));
          g.rotation.x += dt * 2;
        });
        faiscas.children.forEach((fa) => {
          const f = (fa.userData.f + agora * 0.45) % 1;
          fa.position.copy(fa.userData.origem).addScaledVector(fa.userData.dir, f * 0.8);
          fa.scale.setScalar(est.metab * (1 - f));
          fa.rotation.y += dt * 4;
        });
        cadeia.visible = est.metab > 0.05;
        const nAmino = Math.floor(((agora * 2) % 10));
        cadeia.children.forEach((a, i) => { a.visible = i < nAmino; a.scale.setScalar(est.metab); });
        C.mitos.children.forEach((m, i) => m.scale.setScalar(1 + 0.12 * est.metab * Math.sin(agora * 5 + i)));

        // hereditariedade: membrana some, núcleo e DNA em destaque
        C.membranaMat.opacity = 0.22 * (1 - 0.7 * est.foco);
        C.nucleoMat.opacity = 0.55 - 0.3 * est.foco;
        C.dna.scale.setScalar(1 + 0.08 * est.foco * Math.sin(agora * 4));

        // divisão: o DNA se duplica e a célula vira duas
        const d = suave(est.divide);
        C2.g.visible = d > 0.02;
        const afast = 2.3 * d;
        const esc = 1 - 0.22 * d;
        C.g.position.x = -afast; C2.g.position.x = afast;
        C.g.scale.set(esc * (1 + 0.15 * Math.sin(Math.PI * d)), esc * (1 - 0.1 * Math.sin(Math.PI * d)), esc);
        C2.g.scale.copy(C.g.scale);
        const someCelula = 1 - est.tecido;
        C.g.visible = someCelula > 0.05;
        C2.g.visible = C2.g.visible && someCelula > 0.05;
        if (est.tecido > 0.01) { C.g.scale.multiplyScalar(someCelula); C2.g.scale.multiplyScalar(someCelula); }

        // tecido
        tecido.visible = est.tecido > 0.03;
        tecido.children.forEach((h, i) => {
          const atraso = limitar(est.tecido * 1.6 - (h.position.length() / 6) * 0.6);
          h.scale.setScalar(Math.max(0.001, atraso));
        });
      },
    };
  },
});
