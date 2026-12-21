// Ficha interativa: órgãos da planta, xilema e transpiração, estômato, floema (fonte → dreno), flor → fruto e fototropismo
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  raiz: { nome: "Raiz", texto: "Fixa a planta e absorve água e sais pelos pelos absorventes da zona pilífera." },
  caule: { nome: "Caule", texto: "Sustenta a planta e conduz as seivas. Tem nós, entrenós e gemas." },
  folha: { nome: "Folha", texto: "Faz fotossíntese no mesofilo e troca gases com o ar pelos estômatos." },
  flor: { nome: "Flor", texto: "Órgão reprodutor. Depois da fecundação, o ovário vira fruto e os óvulos viram sementes." },
  xilema: { nome: "Xilema", texto: "Leva a seiva bruta (água e sais) da raiz até as folhas. Seus vasos são células mortas." },
  floema: { nome: "Floema", texto: "Leva a seiva elaborada (sacarose) das folhas até raízes, frutos e gemas. Formado por células vivas." },
  estomato: { nome: "Estômato", texto: "Duas células-guarda e o ostíolo. Túrgidas, abrem; murchas, fecham. Por ali entra CO₂ e sai vapor de água." },
  sol: { nome: "Luz", texto: "Estimula a fotossíntese, a abertura dos estômatos e o fototropismo." },
};

const PASSOS = [
  { titulo: "Os órgãos da planta", texto: "Raiz, caule e folhas são vegetativos; a flor é reprodutiva. Gire e toque nas partes.", cam: [0, 3, 11], olhar: [0, 1.4, 0] },
  { titulo: "1. A água sobe pelo xilema", texto: "Os pelos absorventes puxam água do solo. A transpiração nas folhas puxa a coluna de água, que sobe inteira pela coesão entre as moléculas.", cam: [3, 2, 9], olhar: [0, 1, 0] },
  { titulo: "2. O estômato abre e fecha", texto: "Com luz e água, as células-guarda ficam túrgidas e o ostíolo abre: entra CO₂ e sai vapor. Na seca, elas murcham e ele fecha.", cam: [5.2, 3.6, 7], olhar: [5.6, 3.2, 0] },
  { titulo: "3. O floema distribui o açúcar", texto: "A sacarose feita nas folhas (fontes) desce e sobe pelo floema até os drenos: raízes, gemas, flores e frutos.", cam: [-3, 2, 9], olhar: [0, 1, 0] },
  { titulo: "4. A flor vira fruto", texto: "Depois da polinização e da fecundação, as pétalas caem, o ovário cresce e forma o fruto, com as sementes dentro.", cam: [1.4, 4.4, 3.8], olhar: [0, 3.8, 0] },
  { titulo: "5. Crescendo para a luz", texto: "Com luz de um lado só, a auxina vai para o lado sombreado, que cresce mais. O caule se curva em direção à luz.", cam: [0, 3, 11], olhar: [0, 1.8, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["raiz", "caule", "folha", "flor", "xilema", "floema"],
  passos: PASSOS,
  rotuloComecar: "Ver funcionar ›",
  distMin: 3, distMax: 30,
  envolventes: ["caule"],
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const solo = new THREE.Mesh(new THREE.BoxGeometry(8, 2.4, 3), mat(0x8a5a3c, { transparent: true, opacity: 0.3, depthWrite: false })); solo.position.y = -1.2; cena.add(solo);

    // planta articulada (o caule pode curvar)
    const planta = new THREE.Group(); cena.add(planta);
    const segs = []; let pai = planta;
    for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.position.y = i === 0 ? 0 : 0.65; pai.add(g); segs.push(g); pai = g; }
    const mCaule = mat(0x3f9e4f, { transparent: true, opacity: 0.55, depthWrite: false });
    segs.forEach((g) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.66, 16), mCaule); c.position.y = 0.33; g.add(marcar(c, "caule")); });
    const mXil = mat(0x4aa3ff, { emissive: 0x0a3a7a }), mFlo = mat(0xf2b705, { emissive: 0x5a4000 });
    segs.forEach((g) => { g.add(marcar(tubo([-0.06, 0, 0], [-0.06, 0.66, 0], 0.04, mXil), "xilema")); g.add(marcar(tubo([0.07, 0, 0], [0.07, 0.66, 0], 0.035, mFlo), "floema")); });
    // folhas
    const mFol = mat(0x2fbf71);
    const folhas = [[1, 1], [2, -1], [3, 1], [4, -1]].map(([i, s]) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 10), mFol); f.scale.set(1.6, 0.12, 0.7); f.position.set(s * 0.85, 0.4, 0); f.rotation.z = s * 0.35; segs[i].add(marcar(f, "folha")); return f; });
    // flor e fruto no topo
    const flor = new THREE.Group(); flor.position.y = 0.7; segs[5].add(flor);
    const petalas = Array.from({ length: 5 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 8), mat(0xff7eb6)); p.scale.set(1, 0.18, 0.55); flor.add(marcar(p, "flor")); return p; });
    const ovario = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), mat(0x8fd14f)); flor.add(marcar(ovario, "flor"));
    const sementes = Array.from({ length: 4 }, (_, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0xf3ead8)); const a = (i / 4) * Math.PI * 2; s.position.set(Math.cos(a) * 0.15, 0, Math.sin(a) * 0.15 + 0.3); flor.add(s); return s; });
    // raízes com pelos
    const mRaiz = mat(0xd9b48a);
    const raizes = new THREE.Group(); planta.add(raizes);
    raizes.add(marcar(tubo([0, 0, 0], [0, -2.1, 0], 0.11, mRaiz), "raiz"));
    [[-1, -0.6], [1, -0.9], [-0.8, -1.4], [0.7, -1.7]].forEach(([dx, y]) => raizes.add(marcar(tubo([0, y + 0.3, 0], [dx, y - 0.3, 0.1], 0.05, mRaiz), "raiz")));
    for (let i = 0; i < 40; i++) { const y = -1.2 - Math.random() * 0.8, a = Math.random() * Math.PI * 2; raizes.add(marcar(tubo([Math.cos(a) * 0.1, y, Math.sin(a) * 0.1], [Math.cos(a) * 0.32, y, Math.sin(a) * 0.32], 0.01, mRaiz), "raiz")); }
    raizes.add(marcar(tubo([-0.05, 0, 0], [-0.05, -2.0, 0], 0.035, mXil), "xilema"));
    const rRaiz = R("raiz", "#8A5A2A", 1.6, -1.8, 0.6), rCaule = R("caule", "#2F9E4F", -1.1, 0.6, 0.4), rFolha = R("folha", "#2F9E4F", 1.9, 2.6, 0), rFlor = R("flor", "#D6457E", 0.9, 4.6, 0);

    // partículas: água (azul) e açúcar (amarelo)
    const agua = Array.from({ length: 30 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0x4aa3ff, { emissive: 0x0a3a7a })); p.userData.f = i / 30; cena.add(p); return p; });
    const vapor = Array.from({ length: 16 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(0xbfe6ff, { transparent: true, opacity: 0.6 })); p.userData = { f: i / 16, s: i % 4 }; cena.add(p); return p; });
    const acucar = Array.from({ length: 26 }, (_, i) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), mFlo); p.userData = { f: i / 26, desce: i % 3 !== 0 }; cena.add(p); return p; });
    const rXil = R("xilema: água e sais ↑", "#0A7FB5", -1.9, 1.0, 0.6, 0.34), rTransp = R("transpiração", "#0A7FB5", 1.9, 3.4, 0.4, 0.34), rFlo = R("floema: açúcar", "#B8860B", 1.9, 1.0, 0.6, 0.34);

    // estômato ampliado (ao lado)
    const est = new THREE.Group(); est.position.set(5.6, 3.2, 0); cena.add(est);
    const placaE = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 0.08), mat(0x9fe0b0)); placaE.position.z = -0.25; est.add(placaE);
    const celG = [-1, 1].map((s) => { const c = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.2, 16, 32, Math.PI), mat(0x2f9e4f)); c.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; est.add(marcar(c, "estomato")); return c; });
    const cloros = Array.from({ length: 8 }, (_, i) => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(0x146b2c)); c.userData.i = i; est.add(c); return c; });
    const co2 = Array.from({ length: 6 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(0x777788)); p.userData.f = i / 6; est.add(p); return p; });
    const h2o = Array.from({ length: 6 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(0x4aa3ff)); p.userData.f = i / 6; est.add(p); return p; });
    const rEst = R("aberto: luz e água", "#1C8D70", 5.6, 4.6, 0, 0.34), rFech = R("fechado: seca", "#E5484D", 5.6, 4.6, 0, 0.34), rTr = R("CO₂ entra · vapor sai", "#3815E8", 5.6, 1.8, 0, 0.3);

    // sol e auxina
    const sol = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), mat(0xffd84a, { emissive: 0xffb000, emissiveIntensity: 1 })); sol.position.set(4.5, 3.5, 0); cena.add(marcar(sol, "sol"));
    const auxina = Array.from({ length: 12 }, (_, i) => { const a = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0xe5484d, { emissive: 0x500000 })); a.userData.i = i; cena.add(a); return a; });
    const rAux = R("auxina no lado sombreado", "#E5484D", -2.2, 2.6, 0.4, 0.34);

    // caminho ao longo do caule (posição mundial de um ponto no segmento)
    const v = new THREE.Vector3();
    const noCaule = (s, dx) => { const i = Math.min(5, Math.floor(s * 6)), f = s * 6 - i; v.set(dx, f * 0.66, 0); return segs[i].localToWorld(v.clone()); };

    return {
      animar(dt, passo, t) {
        cena.updateMatrixWorld();
        [rRaiz, rCaule, rFolha, rFlor].forEach((r) => (r.visible = passo === 0));
        // curvatura do caule (fototropismo)
        const curva = passo === 5 ? suave(limitar((t - 0.8) / 3)) : 0;
        segs.forEach((g, i) => (g.rotation.z = i ? -curva * 0.12 : 0));
        sol.visible = passo === 5 || passo === 2;
        sol.position.set(passo === 2 ? 7.6 : 4.5, passo === 2 ? 4.6 : 3.5, 0);
        auxina.forEach((a) => { a.visible = passo === 5; const s = 0.15 + (a.userData.i / 12) * 0.75; const p = noCaule(s, -0.2 - 0.03 * Math.sin(t * 3 + a.userData.i)); a.position.copy(p).add(new THREE.Vector3(0, 0, 0.12)); });
        rAux.visible = passo === 5 && curva > 0.3;
        // água no xilema
        const x1 = passo === 1;
        agua.forEach((p) => {
          p.visible = x1;
          const c = (t * 0.18 + p.userData.f) % 1;
          if (c < 0.3) { const k = c / 0.3; p.position.set(-0.05, -2.0 + k * 2.0, 0.12); }
          else { const k = (c - 0.3) / 0.7; p.position.copy(noCaule(k * 0.98, -0.06)).add(new THREE.Vector3(0, 0, 0.12)); }
        });
        vapor.forEach((p) => {
          p.visible = x1; const c = (t * 0.3 + p.userData.f) % 1; const f = folhas[p.userData.s]; const w = f.getWorldPosition(new THREE.Vector3());
          p.position.set(w.x + (p.userData.s % 2 ? -1 : 1) * 0.3, w.y - 0.1 - c * 0.2 + c * c * 0.8, 0.5 + c * 0.6); p.scale.setScalar(0.6 + c);
        });
        rXil.visible = rTransp.visible = x1;
        // floema
        const f3 = passo === 3;
        acucar.forEach((p) => {
          p.visible = f3; const c = (t * 0.15 + p.userData.f) % 1;
          if (p.userData.desce) { const s = 0.62 - c * 0.62; if (s > 0) p.position.copy(noCaule(s, 0.07)); else p.position.set(0.07, -c * 2 + 1.24, 0.12); }
          else p.position.copy(noCaule(0.62 + c * 0.37, 0.07));
          p.position.z = 0.14;
        });
        rFlo.visible = f3;
        // estômato
        const e2 = passo === 2 || passo === 0;
        est.visible = passo === 2;
        const ab = passo === 2 ? (Math.sin(t * 0.9) + 1) / 2 : 1;
        celG.forEach((c, i) => (c.position.x = (i ? 1 : -1) * (0.05 + ab * 0.2)));
        cloros.forEach((c) => { const i = c.userData.i, s = i < 4 ? -1 : 1, a = ((i % 4) / 3 - 0.5) * 2.2; c.position.set(s * (0.05 + ab * 0.2) + s * Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.22); });
        co2.forEach((p) => { p.visible = ab > 0.5; const c = (t * 0.5 + p.userData.f) % 1; p.position.set(-0.1 + p.userData.f * 0.2, 0.8 - c * 0.8, 1.2 - c * 1.2); });
        h2o.forEach((p) => { p.visible = ab > 0.5; const c = (t * 0.5 + p.userData.f) % 1; p.position.set(0.1 - p.userData.f * 0.2, -0.6 + c * 0.6, c * 1.4); });
        rEst.visible = passo === 2 && ab > 0.5; rFech.visible = passo === 2 && ab <= 0.5; rTr.visible = passo === 2;
        // flor → fruto
        const c4 = passo === 4 ? (t % 7) / 7 : 0;
        const cai = suave(limitar((c4 - 0.15) / 0.25)), cresce = suave(limitar((c4 - 0.4) / 0.35));
        petalas.forEach((p, i) => { const a = (i / 5) * Math.PI * 2; p.visible = cai < 0.98; p.position.set(Math.cos(a) * (0.32 + cai * 0.4), 0.05 - cai * 1.4, Math.sin(a) * (0.32 + cai * 0.4)); p.rotation.y = -a; });
        ovario.scale.setScalar(1 + cresce * 2.4); ovario.material.color.setHex(cresce > 0.6 ? 0xe5484d : 0x8fd14f);
        sementes.forEach((s) => (s.visible = passo === 4 && cresce > 0.95));
        planta.rotation.y = passo === 0 ? Math.sin(t * 0.3) * 0.3 : 0;
      },
    };
  },
});
