// Ficha interativa: seleção natural nas mariposas Biston betularia
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  clara: { nome: "Forma clara", texto: "Asas claras e salpicadas. Some no tronco com liquens e aparece no tronco escurecido." },
  escura: { nome: "Forma escura", texto: "Forma melânica. A cor é hereditária e surgiu por mutação, não pela fuligem." },
  ave: { nome: "Ave predadora", texto: "Caça pela visão. Come mais as mariposas que contrastam com o tronco." },
  tronco: { nome: "Tronco", texto: "Limpo, é claro e coberto de liquens. Com a poluição, os liquens morrem e a fuligem o escurece." },
};
const PASSOS = [
  { titulo: "Mariposas no tronco", texto: "Biston betularia descansa de dia sobre as árvores. Há uma forma clara e uma escura. Toque nas mariposas, na ave e no tronco.", cam: [0, 0.4, 13.5], olhar: [0, 0.2, 0] },
  { titulo: "1. Tronco limpo", texto: "Com liquens, o tronco é claro. As mariposas claras quase somem, e a escura aparece. As escuras são raras.", cam: [0, 0.3, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "2. Chega a fuligem", texto: "Na Revolução Industrial, a poluição mata os liquens e escurece os troncos. As mariposas não mudam de cor: muda o fundo.", cam: [0, 0.3, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "3. A ave seleciona", texto: "Agora as claras são as mais visíveis e as mais comidas. As escuras sobrevivem mais.", cam: [0, 0.3, 12], olhar: [0, 0.3, 0] },
  { titulo: "4. A população muda", texto: "As escuras deixam mais descendentes, que herdam a cor. Depois de muitas gerações, elas são a maioria.", cam: [0, 0.3, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "5. O ar fica limpo", texto: "Com as leis contra a poluição, os troncos clareiam. A vantagem se inverte, e as claras voltam a ser comuns.", cam: [0, 0.3, 11.5], olhar: [0, 0.3, 0] },
];
// quais das 10 mariposas são claras em cada etapa (as demais são escuras)
const CLARAS = [6, 9, 9, 9, 1, 9];
const POS = [[-1.25, 2.1], [0.35, 2.5], [1.45, 1.7], [-0.45, 1.25], [0.75, 0.75], [-1.5, 0.35], [1.6, -0.1], [-0.35, -0.25], [0.6, -1.0], [-1.2, -1.15]];
const ORDEM = [3, 6, 0, 8, 5, 1, 7, 2, 9, 4];           // ordem em que cada lugar troca de cor

iniciarFicha({
  partes: PARTES,
  chips: ["clara", "escura", "ave", "tronco"],
  passos: PASSOS,
  rotuloComecar: "Ver o tronco limpo ›",
  distMin: 3, distMax: 32,
  construir({ THREE, cena, mat, marcar }) {
    const RT = 2.5, CLARO = new THREE.Color(0xd9d3c0), FULIGEM = new THREE.Color(0x3a3430);
    const mTronco = mat(0xd9d3c0);
    const tr = new THREE.Group(); cena.add(marcar(tr, "tronco"));
    tr.add(new THREE.Mesh(new THREE.CylinderGeometry(RT, RT, 7.6, 64), mTronco));
    const sulco = mat(0xb9b19a);
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2 + Math.sin(i * 7) * 0.06, y = Math.sin(i * 3.7) * 2.2, h = 1 + (i % 4) * 0.4;
      tr.add(tubo([Math.sin(a) * RT * 1.005, y - h / 2, Math.cos(a) * RT * 1.005], [Math.sin(a + 0.04) * RT * 1.005, y + h / 2, Math.cos(a + 0.04) * RT * 1.005], 0.035, sulco));
    }
    const mLiq = [mat(0xf1eee0), mat(0xc3cfae)], liquens = [];
    for (let i = 0; i < 90; i++) {
      const a = i * 2.39996, y = -3.5 + (i / 90) * 7, m = new THREE.Mesh(new THREE.SphereGeometry(0.16 + (i % 5) * 0.045, 12, 8), mLiq[i % 2]);
      m.position.set(Math.sin(a) * RT, y, Math.cos(a) * RT); m.scale.z = 0.16; m.rotation.y = a; tr.add(m); liquens.push(m);
    }

    // mariposa pousada: asas abertas e achatadas sobre a casca
    const asa = (dir) => {
      const s = new THREE.Shape();
      s.moveTo(0, 0.12); s.bezierCurveTo(dir * 0.25, 0.32, dir * 0.6, 0.3, dir * 0.72, 0.12);
      s.bezierCurveTo(dir * 0.62, -0.08, dir * 0.5, -0.2, dir * 0.36, -0.3); s.bezierCurveTo(dir * 0.2, -0.36, dir * 0.06, -0.25, 0, -0.1);
      return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false, curveSegments: 14 });
    };
    const G_ASA = [asa(-1), asa(1)];
    function mariposa(chave) {
      const escura = chave === "escura", g = new THREE.Group();
      const m1 = mat(escura ? 0x2a2523 : 0xe9e4d4, { side: THREE.DoubleSide }), m2 = mat(escura ? 0x4a423d : 0x6d665a);
      const asas = G_ASA.map((geo) => { const p = new THREE.Group(); p.add(new THREE.Mesh(geo, m1)); g.add(p); return p; });
      asas.forEach((p, k) => {
        const d = k ? 1 : -1;
        [[0.2, 0.12], [0.38, 0.16], [0.52, 0.08], [0.3, -0.06], [0.42, -0.12], [0.2, -0.18]].forEach(([x, y], i) => {
          const q = new THREE.Mesh(new THREE.SphereGeometry(0.028 + (i % 3) * 0.008, 8, 6), m2); q.scale.z = 0.35; q.position.set(d * x, y, 0.035); p.add(q);
        });
      });
      const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.32, 8, 14), m1); c.position.set(0, -0.02, 0.05); g.add(c);
      [-1, 1].forEach((s) => g.add(tubo([s * 0.03, 0.2, 0.05], [s * 0.17, 0.36, 0.06], 0.012, m2)));
      g.userData.asas = asas;
      return marcar(g, chave);
    }
    const lugares = POS.map(([x, y], i) => {
      const a = Math.asin(x / RT), base = new THREE.Group();
      base.position.set(Math.sin(a) * (RT + 0.05), y, Math.cos(a) * (RT + 0.05)); base.rotation.y = a; cena.add(base);
      const inc = new THREE.Group(); inc.rotation.z = Math.sin(i * 5.1) * 0.7; base.add(inc);
      const cl = mariposa("clara"), es = mariposa("escura"); inc.add(cl, es);
      return { base, inc, cl, es, vez: ORDEM.indexOf(i), a };
    });

    // ave
    const ave = new THREE.Group(); cena.add(marcar(ave, "ave"));
    const mDorso = mat(0x5a7fb8), mPeito = mat(0xf0a868), mBico = mat(0x2c2c2c);
    const corpo = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), mDorso); corpo.scale.set(1.35, 0.95, 0.95); ave.add(corpo);
    const peito = new THREE.Mesh(new THREE.SphereGeometry(0.37, 20, 16), mPeito); peito.scale.set(1.15, 0.9, 0.98); peito.position.set(-0.13, -0.09, 0); ave.add(peito);
    const cab = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), mDorso); cab.position.set(-0.56, 0.28, 0); ave.add(cab);
    const bico = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.3, 14), mBico); bico.rotation.z = Math.PI / 2; bico.position.set(-0.93, 0.25, 0); ave.add(bico);
    [-1, 1].forEach((s) => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mBico); o.position.set(-0.68, 0.34, s * 0.2); ave.add(o); });
    const cauda = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.26), mDorso); cauda.position.set(0.78, 0.08, 0); cauda.rotation.z = 0.2; ave.add(cauda);
    const asasAve = [-1, 1].map((s) => {
      const p = new THREE.Group(); p.position.set(0.02, 0.18, s * 0.28);
      const w = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 12), mDorso); w.scale.set(0.62, 0.07, 1.05); w.position.z = s * 0.45; p.add(w); ave.add(p); return p;
    });

    const R = (t, cor, x, y, z, alt) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    // placar de proporção (exemplo ilustrativo)
    const placar = new THREE.Group(); placar.position.set(0, -2.45, 2.95); cena.add(placar);
    const bClara = new THREE.Mesh(new THREE.BoxGeometry(1, 0.28, 0.12), mat(0xf3ecd6)), bEsc = new THREE.Mesh(new THREE.BoxGeometry(1, 0.28, 0.12), mat(0x141210));
    const mold = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.4, 0.08), mat(0x3815e8)); mold.position.z = -0.04; placar.add(mold, bClara, bEsc);
    const rs = [
      null,
      R("escuras: raras", "#3815E8", 0, 3.35, 2.7, 0.42),
      R("fuligem no tronco", "#5a4a42", 0, 3.35, 2.7, 0.42),
      R("claras: mais comidas", "#D8283A", 0, 3.35, 2.7, 0.42),
      R("escuras: maioria", "#3815E8", 0, 3.35, 2.7, 0.42),
      R("ar limpo: claras voltam", "#1C8D70", 0, 3.35, 2.7, 0.42),
    ];
    const caca = [0, 4, 7].map((i) => lugares[i]);        // claras comidas na etapa 3
    let fulAtual = 0, nAtual = CLARAS[0];

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        // cor do tronco
        const ful = passo === 2 ? suave(limitar((T - 0.8) / 2.6)) : passo === 3 || passo === 4 ? 1 : passo === 5 ? 1 - suave(limitar((T - 0.6) / 2.4)) : 0;
        fulAtual += (ful - fulAtual) * Math.min(1, dt * 6);
        mTronco.color.lerpColors(CLARO, FULIGEM, fulAtual); sulco.color.setHex(0xb9b19a).lerp(new THREE.Color(0x1f1b19), fulAtual);
        liquens.forEach((m, i) => { const e = limitar(1.25 - fulAtual * 1.6 + (i % 7) * 0.05); m.visible = e > 0.04; m.scale.set(e, e, 0.16 * e + 0.001); });
        // proporção de claras e escuras
        let alvo = CLARAS[passo] ?? 6;
        if (passo === 4) alvo = 9 - 8 * suave(limitar((T - 0.8) / 4));
        if (passo === 5) alvo = 1 + 8 * suave(limitar((T - 2.8) / 4));
        nAtual += (alvo - nAtual) * Math.min(1, dt * 6);
        lugares.forEach((L, i) => {
          const k = limitar(nAtual - L.vez + 0.5);        // 1 = clara, 0 = escura
          let c = suave(limitar(k * 2 - 1)), e = suave(limitar(1 - k * 2));
          let some = 1;
          if (passo === 3) { const j = caca.indexOf(L); if (j >= 0) some = 1 - limitar((T - (1.55 + j * 1.7)) / 0.18); }
          L.cl.scale.setScalar(Math.max(0.001, c * some)); L.cl.visible = c * some > 0.02;
          L.es.scale.setScalar(Math.max(0.001, e)); L.es.visible = e > 0.02;
          const bate = Math.max(0, Math.sin(T * 0.9 + i * 2.1) - 0.93) * 6;
          [L.cl, L.es].forEach((g) => g.userData.asas.forEach((p, q) => { p.rotation.y = (q ? -1 : 1) * bate * 0.9; }));
        });
        // ave: pousada no ar ao lado ou caçando
        let x = 3.55, y = 1.35 + Math.sin(T * 1.6) * 0.12, z = 1.9, vira = 0;
        if (passo === 3) {
          const ciclo = (T - 0.7) / 1.7, j = Math.floor(ciclo), f = ciclo - j;
          if (T > 0.7 && j < 3) {
            const p = caca[j].base.position, v = f < 0.5 ? suave(f * 2) : 1 - suave((f - 0.5) * 2);
            x += (p.x + 1.0 - x) * v; y += (p.y - 0.25 - y) * v; z += (p.z + 0.35 - z) * v; vira = v * 0.12;
          }
        }
        ave.position.set(x, y, z); ave.rotation.set(0, vira, 0); ave.visible = true;
        asasAve.forEach((p, k) => { p.rotation.x = (k ? -1 : 1) * (Math.sin(T * 13) * 0.65 + 0.1); });
        // placar
        const fr = Math.min(0.97, Math.max(0.03, nAtual / 10)); const W = 3.5;
        bClara.scale.x = W * fr; bClara.position.x = -W / 2 + (W * fr) / 2; bEsc.scale.x = W * (1 - fr); bEsc.position.x = W / 2 - (W * (1 - fr)) / 2;
        placar.visible = passo > 0;
        rs.forEach((r, i) => { if (r) r.visible = passo === i && (i === 1 || T > (i === 4 ? 3.5 : i === 5 ? 5 : 1.2)); });
      },
    };
  },
});
