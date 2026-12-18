// Ficha interativa: o frasco de pescoço de cisne de Pasteur
import { iniciarFicha, CORES, limitar } from "./palco.js";

const PARTES = {
  frasco: { nome: "Frasco de vidro", curto: "Frasco", texto: "Recipiente de vidro com o caldo. Ficou sempre aberto ao ar, sem rolha." },
  caldo: { nome: "Caldo nutritivo", curto: "Caldo", texto: "Líquido rico em nutrientes, ótimo alimento para micróbios. Se ficasse turvo, era sinal de que micróbios estavam se multiplicando." },
  pescoco: { nome: "Pescoço de cisne", curto: "Pescoço de cisne", texto: "Gargalo esticado e curvado no fogo, em forma de S. Deixa o ar entrar, mas segura a poeira." },
  curva: { nome: "Curva com gotas", curto: "Curva", texto: "Na parte baixa da curva se juntam gotas de água do vapor. A poeira e os micróbios do ar ficam presos ali." },
  chama: { nome: "Bico de Bunsen", curto: "Chama", texto: "Fonte de calor usada para ferver o caldo e matar os micróbios que havia nele." },
  poeira: { nome: "Poeira e micróbios do ar", texto: "Partículas que flutuam no ar e carregam micróbios. São elas que contaminam o caldo." },
  microbios: { nome: "Micróbios no caldo", texto: "Com o gargalo quebrado, a poeira cai no caldo e os micróbios se multiplicam. O caldo fica turvo." },
};

const PASSOS = [
  { titulo: "O frasco de Pasteur", texto: "Por volta de 1860, Louis Pasteur fez o experimento que derrubou a geração espontânea. Gire o frasco e toque nas partes.", cam: [1.5, 3, 8.5], olhar: [1.2, 1.8, 0] },
  { titulo: "1. Caldo nutritivo", texto: "Pasteur colocou um caldo nutritivo, rico em alimento para micróbios, num frasco de vidro.", cam: [0.3, 1.8, 5.2], olhar: [0, 1.1, 0] },
  { titulo: "2. Pescoço de cisne", texto: "Ele aqueceu e esticou o gargalo, curvando-o em forma de S, como o pescoço de um cisne. O frasco continuou aberto.", cam: [1.8, 3.4, 7.4], olhar: [1.5, 3.0, 0] },
  { titulo: "3. Fervura", texto: "O caldo foi fervido. O calor matou os micróbios que havia nele. O vapor se condensou em gotas na curva do gargalo.", cam: [0.8, 1.4, 8.6], olhar: [0.8, 1.2, 0] },
  { titulo: "4. Ar livre, caldo estéril", texto: "O ar entrava livremente, mas a poeira e os micróbios do ar ficavam presos nas gotas da curva. O caldo continuou limpo, sem micróbios, por muito tempo.", cam: [2.4, 3.4, 6.6], olhar: [1.8, 2.6, 0] },
  { titulo: "5. Gargalo quebrado", texto: "Quando o gargalo era quebrado, a poeira caía direto no caldo. Em pouco tempo ele ficava turvo, cheio de micróbios.", cam: [0.6, 2.4, 6.2], olhar: [0, 1.6, 0] },
  { titulo: "Conclusão", texto: "Os micróbios vinham do ar, e não do caldo. Como o ar entrava, não faltava nenhuma \"força vital\". Fim da abiogênese: todo ser vivo vem de outro ser vivo (biogênese).", cam: [1.5, 3, 8.5], olhar: [1.2, 1.8, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["caldo", "pescoco", "curva", "chama", "frasco"],
  passos: PASSOS,
  envolventes: ["frasco", "pescoco"],
  rotuloComecar: "Fazer o experimento ›",
  distMin: 3, distMax: 18,
  construir({ THREE, cena, mat, marcar }) {
    const vidro = (op = 0.22) => mat(0xdff3ff, { transparent: true, opacity: op, roughness: 0.1, metalness: 0, depthWrite: false, side: THREE.DoubleSide });
    const Y0 = 1.2, R = 1.2;

    // suporte e bico de Bunsen
    const suporte = new THREE.Group();
    const anel = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.04, 8, 40), mat(0x55555f, { metalness: 0.6 }));
    anel.rotation.x = Math.PI / 2; anel.position.y = 0.2;
    suporte.add(anel);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const perna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 6), mat(0x55555f, { metalness: 0.6 }));
      perna.position.set(Math.cos(a) * 0.8, -0.65, Math.sin(a) * 0.8);
      perna.rotation.z = Math.cos(a) * -0.08; perna.rotation.x = Math.sin(a) * 0.08;
      suporte.add(perna);
    }
    cena.add(suporte);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.12, 24), mat(CORES.preto));
    base.position.y = -1.5;
    const tuboB = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 16), mat(0x9a9aa5, { metalness: 0.7, roughness: 0.3 }));
    tuboB.position.y = -1.0;
    const bico = new THREE.Group();
    bico.add(base, tuboB);
    cena.add(bico);
    const chama = new THREE.Group();
    const chamaFora = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.8, 20), new THREE.MeshBasicMaterial({ color: 0x4f7dff, transparent: true, opacity: 0.6 }));
    const chamaDentro = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 16), new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.9 }));
    chamaFora.position.y = 0.4; chamaDentro.position.y = 0.2;
    chama.add(chamaFora, chamaDentro);
    chama.position.y = -0.55;
    cena.add(chama);
    marcar(bico, "chama"); marcar(chama, "chama");

    // bulbo de vidro e caldo
    const bulbo = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28), vidro());
    bulbo.position.y = Y0;
    cena.add(bulbo);
    marcar(bulbo, "frasco");
    const caldoMat = mat(0xe8a33d, { transparent: true, opacity: 0.85, roughness: 0.3 });
    const caldo = new THREE.Group();
    const fundo = new THREE.Mesh(new THREE.SphereGeometry(R * 0.95, 40, 20, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), caldoMat);
    const topo = new THREE.Mesh(new THREE.CircleGeometry(Math.sin(Math.PI * 0.45) * R * 0.95, 40), caldoMat);
    topo.rotation.x = -Math.PI / 2;
    topo.position.y = Math.cos(Math.PI * 0.45) * R * 0.95;
    caldo.add(fundo, topo);
    caldo.position.y = Y0;
    cena.add(caldo);
    marcar(caldo, "caldo");
    const nivel = Y0 + Math.cos(Math.PI * 0.45) * R * 0.95;

    // pescoço: toco reto + parte curva (que pode quebrar)
    const toco = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.7, 20, 1, true), vidro(0.3));
    toco.position.y = Y0 + R - 0.05 + 0.35;
    cena.add(toco);
    const pts = [[0, 2.85], [0, 3.3], [0.35, 3.75], [0.95, 3.75], [1.35, 3.2], [1.75, 2.62], [2.2, 2.6], [2.6, 3.1], [2.85, 3.75], [3.0, 4.2]].map(([x, y]) => new THREE.Vector3(x, y, 0));
    const curvaPescoco = new THREE.CatmullRomCurve3(pts);
    const pescocoMat = vidro(0.3);
    const pescoco = new THREE.Mesh(new THREE.TubeGeometry(curvaPescoco, 160, 0.12, 16, false), pescocoMat);
    const quebravel = new THREE.Group();
    quebravel.add(pescoco);
    cena.add(quebravel);
    marcar(toco, "pescoco"); marcar(pescoco, "pescoco");

    // ponto mais baixo da curva (onde as gotas se juntam)
    let uBaixo = 0, yMin = 9;
    for (let i = 0; i <= 200; i++) { const p = curvaPescoco.getPointAt(i / 200); if (i > 80 && p.y < yMin) { yMin = p.y; uBaixo = i / 200; } }
    const pBaixo = curvaPescoco.getPointAt(uBaixo);
    const gotas = new THREE.Group();
    const gotaMat = mat(0x8fd3ff, { transparent: true, opacity: 0.85, roughness: 0.05 });
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Mesh(new THREE.SphereGeometry(0.05 + Math.random() * 0.03, 12, 8), gotaMat);
      g.position.copy(pBaixo).add(new THREE.Vector3((i - 2.5) * 0.06, -0.05 + Math.random() * 0.03, (Math.random() - 0.5) * 0.08));
      gotas.add(g);
    }
    quebravel.add(gotas);
    marcar(gotas, "curva");
    // um anel invisível maior em volta da curva facilita o toque
    const alvoCurva = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
    alvoCurva.position.copy(pBaixo);
    quebravel.add(alvoCurva);
    marcar(alvoCurva, "curva");

    // bolhas e vapor da fervura
    const bolhas = new THREE.Group();
    for (let i = 0; i < 26; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.04 + Math.random() * 0.04, 10, 8), mat(0xfff4dc, { transparent: true, opacity: 0.8 }));
      b.userData = { x: (Math.random() - 0.5) * 1.5, z: (Math.random() - 0.5) * 1.5, f: Math.random() };
      bolhas.add(b);
    }
    cena.add(bolhas);
    const vapor = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const v = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }));
      v.userData.f = i / 18;
      vapor.add(v);
    }
    cena.add(vapor);

    // poeira do ar: umas presas na curva, outras flutuando
    const poeiraMat = mat(0x7a6a55, { roughness: 1 });
    const microbioMat = mat(0x3faa5c, { emissive: 0x0d3a1a });
    const presas = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), i % 3 ? poeiraMat : microbioMat);
      p.userData = { atraso: i * 0.35, desvio: new THREE.Vector3((Math.random() - 0.5) * 0.12, (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.1) };
      presas.add(p);
    }
    quebravel.add(presas);
    marcar(presas, "poeira");
    const soltas = new THREE.Group();
    for (let i = 0; i < 28; i++) {
      const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), i % 3 ? poeiraMat : microbioMat);
      p.userData = { base: new THREE.Vector3(-1.5 + Math.random() * 6, 2.2 + Math.random() * 3.2, (Math.random() - 0.5) * 3), f: Math.random() * 6 };
      soltas.add(p);
    }
    cena.add(soltas);
    marcar(soltas, "poeira");

    // poeira que cai pelo toco quebrado e micróbios que se multiplicam
    const caindo = new THREE.Group();
    for (let i = 0; i < 12; i++) {
      const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), i % 2 ? poeiraMat : microbioMat);
      p.userData = { f: i / 12, x: (Math.random() - 0.5) * 0.16, z: (Math.random() - 0.5) * 0.16 };
      caindo.add(p);
    }
    cena.add(caindo);
    const microbios = new THREE.Group();
    for (let i = 0; i < 70; i++) {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.07, 4, 8), microbioMat);
      let x, y, z;
      do { x = (Math.random() - 0.5) * 2; y = -Math.random() * 1.05; z = (Math.random() - 0.5) * 2; } while (x * x + y * y + z * z > 1.0);
      m.position.set(x, Y0 + y + 0.1, z);
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      m.userData.ordem = i / 70;
      microbios.add(m);
    }
    cena.add(microbios);
    marcar(microbios, "microbios");

    const est = { fogo: 0, presas: 0, quebra: 0, turvo: 0, ar: 0 };
    const corLimpa = new THREE.Color(0xe8a33d), corTurva = new THREE.Color(0x9c8a58);
    const tmp = new THREE.Vector3();

    return {
      animar(dt, passo, t, k) {
        const alvo = {
          fogo: passo === 3 ? 1 : 0,
          presas: passo === 4 ? limitar(t / 4) : passo >= 5 || passo === 0 ? 1 : passo === 6 ? 1 : 0,
          quebra: passo === 5 ? 1 : 0,
          turvo: passo === 5 ? limitar((t - 1.5) / 3) : 0,
          ar: passo === 0 || passo >= 4 ? 1 : 0,
        };
        est.fogo += (alvo.fogo - est.fogo) * k;
        est.quebra += (alvo.quebra - est.quebra) * k * 0.7;
        est.ar += (alvo.ar - est.ar) * k;
        est.presas = passo === 4 ? alvo.presas : est.presas + (alvo.presas - est.presas) * k;
        est.turvo = passo === 5 ? alvo.turvo : est.turvo + (alvo.turvo - est.turvo) * k * 2;
        const agora = performance.now() / 1000;

        // chama tremendo
        chama.visible = est.fogo > 0.03;
        chama.scale.set(est.fogo, est.fogo * (0.9 + 0.12 * Math.sin(agora * 25)), est.fogo);

        // bolhas e vapor
        bolhas.children.forEach((b) => {
          const f = (b.userData.f + agora * 0.6) % 1;
          b.position.set(b.userData.x * (1 - f * 0.3), Y0 - 0.9 + f * (nivel - Y0 + 0.9), b.userData.z * (1 - f * 0.3));
          b.visible = est.fogo > 0.3;
        });
        vapor.children.forEach((v) => {
          const f = (v.userData.f + agora * 0.25) % 1;
          v.position.copy(curvaPescoco.getPointAt(Math.min(1, f)));
          v.material.opacity = 0.45 * est.fogo;
          v.visible = est.fogo > 0.3 && est.quebra < 0.1;
        });
        gotas.visible = passo >= 3 || passo === 0;
        gotas.children.forEach((g) => g.scale.setScalar(passo === 3 ? limitar(t / 2) : 1));

        // poeira entrando e ficando presa na curva
        presas.visible = est.presas > 0.01 && passo !== 1 && passo !== 2 && passo !== 3;
        presas.children.forEach((p) => {
          const f = limitar(est.presas * 4 - p.userData.atraso);
          const u = 1 - f * (1 - uBaixo);
          p.position.copy(curvaPescoco.getPointAt(u)).add(tmp.copy(p.userData.desvio).multiplyScalar(f));
        });
        soltas.visible = est.ar > 0.05;
        soltas.children.forEach((p) => {
          const f = p.userData.f + agora * 0.4;
          p.position.copy(p.userData.base).add(tmp.set(Math.sin(f) * 0.3, Math.cos(f * 0.7) * 0.2, Math.sin(f * 0.5) * 0.3));
          p.rotation.x += dt;
        });

        // gargalo quebrado: a parte curva cai de lado e some
        quebravel.visible = est.quebra < 0.97;
        quebravel.position.set(est.quebra * 1.6, -est.quebra * 2.2, est.quebra * 0.8);
        quebravel.rotation.z = -est.quebra * 0.9;
        pescocoMat.opacity = 0.3 * (1 - est.quebra);
        caindo.visible = passo === 5 && est.quebra > 0.5;
        caindo.children.forEach((p) => {
          const f = (p.userData.f + agora * 0.5) % 1;
          p.position.set(p.userData.x, 3.6 - f * (3.6 - nivel), p.userData.z);
        });

        // caldo turvo e micróbios
        caldoMat.color.copy(corLimpa).lerp(corTurva, est.turvo);
        caldoMat.opacity = 0.85 + 0.1 * est.turvo;
        microbios.visible = est.turvo > 0.02;
        microbios.children.forEach((m) => { m.visible = m.userData.ordem < est.turvo; m.rotation.y += dt * 1.5; });
      },
    };
  },
});
