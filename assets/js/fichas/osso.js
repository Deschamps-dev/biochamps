// Ficha interativa: osso longo em corte, ósteon, osso esponjoso e remodelação óssea
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  compacto: { nome: "Osso compacto", curto: "Osso compacto", texto: "Parte externa, densa e resistente, organizada em ósteons." },
  esponjoso: { nome: "Osso esponjoso", curto: "Osso esponjoso", texto: "Rede de trabéculas, leve e resistente. Nos espaços fica a medula óssea vermelha." },
  medula: { nome: "Medula óssea amarela", curto: "Medula amarela", texto: "Rica em gordura, ocupa o canal central dos ossos longos no adulto." },
  vermelha: { nome: "Medula óssea vermelha", curto: "Medula vermelha", texto: "Produz as células do sangue. Não confunda com a medula espinal, que é parte do sistema nervoso." },
  cartilagem: { nome: "Cartilagem articular", curto: "Cartilagem", texto: "Cartilagem hialina que reduz o atrito entre os ossos na articulação." },
  periosteo: { nome: "Periósteo", curto: "Periósteo", texto: "Camada de conjuntivo que envolve o osso, com vasos e nervos." },
  lamela: { nome: "Lamelas", texto: "Camadas de matriz: colágeno, que dá flexibilidade, e fosfato de cálcio, que dá rigidez." },
  canal: { nome: "Canal de Havers", texto: "Canal central do ósteon, por onde passam vasos e nervos." },
  osteocito: { nome: "Osteócito", texto: "Célula madura, presa em uma lacuna. Mantém a matriz e se comunica por canalículos." },
  osteoclasto: { nome: "Osteoclasto", texto: "Célula grande, com vários núcleos, que reabsorve a matriz óssea." },
  osteoblasto: { nome: "Osteoblasto", texto: "Célula que produz a matriz óssea. Quando fica presa nela, vira osteócito." },
  calcio: { nome: "Íons cálcio", texto: "Saem do osso para o sangue sob ação do paratormônio e ficam no osso sob ação da calcitonina." },
  vaso: { nome: "Vaso sanguíneo", texto: "Leva e traz cálcio, nutrientes e gases." },
};
const PASSOS = [
  { titulo: "Um osso longo em corte", texto: "O osso é um tecido vivo. Toque no osso compacto, no esponjoso, nas medulas, na cartilagem e no periósteo.", cam: [3, 1.5, 10.5], olhar: [0, 0, 0] },
  { titulo: "1. O ósteon", texto: "No osso compacto, a matriz forma lamelas em volta do canal de Havers, por onde passam vasos e nervos. Entre elas ficam os osteócitos.", cam: [1.5, 3.4, 6.5], olhar: [0, 0.2, 0] },
  { titulo: "2. O osso esponjoso", texto: "As trabéculas deixam o osso leve sem perder resistência. Nos espaços, a medula vermelha produz as células do sangue.", cam: [0, 0.8, 7.5], olhar: [0, 0, 0] },
  { titulo: "3. Remodelação", texto: "O osso se renova sempre. Osteoclastos dissolvem a matriz antiga e, atrás deles, osteoblastos produzem matriz nova.", cam: [0, 1.6, 8.5], olhar: [0, 0, 0] },
  { titulo: "4. Cálcio e hormônios", texto: "Se o cálcio do sangue cai, o paratormônio faz o osso liberar cálcio. Se sobe, a calcitonina freia os osteoclastos e o cálcio fica no osso.", cam: [0, 1, 9], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["compacto", "esponjoso", "medula", "vermelha", "cartilagem", "periosteo"], passos: PASSOS,
  rotuloComecar: "Entrar no osso ›", girarNoInicio: false, distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide; const cOs = 0xf3ead2;
    const ale = (i, k = 1) => { const x = Math.sin(i * 127.1 * k + 3.7) * 43758.5; return x - Math.floor(x); };
    // osso longo: metade de trás de um sólido de revolução
    const bone = new THREE.Group(); cena.add(bone); bone.rotation.z = -0.25;
    const pf = (d) => [[0.001, 3.3 - d], [0.7, 3.2 - d], [1.15 - d, 2.8], [1.2 - d, 2.35], [0.85 - d, 1.7], [0.7 - d, 0.9], [0.68 - d, 0], [0.7 - d, -0.9], [0.85 - d, -1.7], [1.2 - d, -2.35], [1.15 - d, -2.8], [0.7, -3.2 + d], [0.001, -3.3 + d]];
    const lat = (pts, m) => new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(Math.max(0.001, p[0]), p[1]))).getPoints(70), 48, Math.PI / 2, Math.PI), m);
    bone.add(marcar(lat(pf(0), mat(cOs, { side: D })), "compacto"));
    // face do corte: anel compacto
    const face = new THREE.Shape(); const cE = new THREE.SplineCurve(pf(0).map((p) => new THREE.Vector2(...p))).getPoints(70); face.moveTo(cE[0].x, cE[0].y); cE.forEach((p) => face.lineTo(p.x, p.y)); [...cE].reverse().forEach((p) => face.lineTo(-p.x, p.y));
    const furo = new THREE.Path(); const inn = [[0.001, 3.05], [0.6, 2.95], [0.95, 2.7], [1.0, 2.35], [0.62, 1.7], [0.4, 0.9], [0.38, 0], [0.4, -0.9], [0.62, -1.7], [1.0, -2.35], [0.95, -2.7], [0.6, -2.95], [0.001, -3.05]]; const cI = new THREE.SplineCurve(inn.map((p) => new THREE.Vector2(...p))).getPoints(70); furo.moveTo(cI[0].x, cI[0].y); cI.forEach((p) => furo.lineTo(p.x, p.y)); [...cI].reverse().forEach((p) => furo.lineTo(-p.x, p.y)); face.holes.push(furo);
    bone.add(marcar(new THREE.Mesh(new THREE.ShapeGeometry(face), mat(0xe9dcb8, { side: D })), "compacto"));
    bone.add(marcar(new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 2.6, 8, 24), mat(0xf2c200)), "medula"));
    const mE = mat(0xd9c48e), mR = mat(0xc0303a);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 46; i++) { const a = [(ale(i) - 0.5) * 1.6, s * (1.75 + ale(i, 2) * 1.1), -0.2 + ale(i, 3) * 0.25], g = ale(i, 4) * Math.PI; bone.add(marcar(tubo(a, [a[0] + Math.cos(g) * 0.35, a[1] + Math.sin(g) * 0.35, a[2]], 0.045, mE), "esponjoso")); }
      const v = new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 16), mR); v.scale.set(1.08, 0.75, 0.2); v.position.set(0, s * 2.35, -0.12); bone.add(marcar(v, "vermelha"));
      const c = new THREE.Mesh(new THREE.SphereGeometry(1.0, 28, 14, Math.PI, Math.PI, 0, 1), mat(0x9fd8ff, { side: D })); c.scale.set(1.12, 0.85, 1.12); c.position.y = s * 2.5; if (s < 0) c.rotation.x = Math.PI, c.rotation.y = Math.PI; bone.add(marcar(c, "cartilagem"));
    }
    const per = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 1.9, 40, 1, true, Math.PI / 2, Math.PI), mat(0xff9fa8, { side: D })); bone.add(marcar(per, "periosteo"));
    // ósteon
    const ost = new THREE.Group(); cena.add(ost); const alt = [2.6, 2.2, 1.8, 1.4];
    [0.55, 0.95, 1.35, 1.75].forEach((r, i) => { const h = 1.4 + (3 - i) * 0.5; const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2); const f = new THREE.Path(); f.absarc(0, 0, r - 0.37, 0, Math.PI * 2, true); s.holes.push(f); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 40 }), mat(i % 2 ? 0xe9dcb8 : 0xf6efdc)); m.rotation.x = -Math.PI / 2; m.position.y = -1.6; ost.add(marcar(m, "lamela"));
      if (i) for (let k = 0; k < 5 + i * 2; k++) { const a = (k / (5 + i * 2)) * Math.PI * 2 + i; const c = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), mat(CORES.roxo)); c.scale.set(1.3, 0.6, 0.8); c.position.set(Math.cos(a) * (r - 0.18), -1.6 + h + 0.03, Math.sin(a) * (r - 0.18)); c.rotation.y = -a + Math.PI / 2; ost.add(marcar(c, "osteocito")); } });
    [[-0.05, 0xd3222a], [0.07, 0x2c5fd6]].forEach(([x, c]) => ost.add(marcar(tubo([x, -1.6, 0], [x, 1.9, 0], 0.055, mat(c)), "canal")));
    [["canal de Havers", 0, 2.25, "#D3222A"], ["osteócitos", 1.7, 0.45, "#3815E8"]].forEach(([n, x, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.32, depthTest: false }); r.position.set(x, y, 0.5); ost.add(r); });
    // esponjoso ampliado
    const esp = new THREE.Group(); cena.add(esp); const nos = []; for (let i = 0; i < 34; i++) nos.push([(ale(i, 5) - 0.5) * 4.6, (ale(i, 6) - 0.5) * 3.8, (ale(i, 7) - 0.5) * 2]);
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); const mTr = mat(cOs);
    nos.forEach((a, i) => { const j = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), mTr); j.position.set(...a); esp.add(marcar(j, "esponjoso")); nos.map((b, q) => [dist(a, b), q]).sort((x, y) => x[0] - y[0]).slice(1, 4).forEach(([, q]) => { if (q > i || true) esp.add(marcar(tubo(a, nos[q], 0.21, mTr), "esponjoso")); }); });
    const hem = Array.from({ length: 34 }, (_, i) => { const b = i % 5 === 0; const h = new THREE.Mesh(new THREE.SphereGeometry(b ? 0.14 : 0.12, 14, 10), mat(b ? 0xffffff : 0xd3222a)); if (!b) h.scale.y = 0.45; h.userData.o = [(ale(i, 8) - 0.5) * 4.4, (ale(i, 9) - 0.5) * 3.6, (ale(i, 11) - 0.5) * 2.2]; esp.add(marcar(h, "vermelha")); return h; });
    // remodelação: superfície óssea formada por colunas
    const rem = new THREE.Group(); cena.add(rem); const mBase = mat(cOs); const cols = [];
    for (let i = 0; i < 34; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.181, 2.4, 1.8), mBase.clone()); c.geometry.translate(0, -1.2, 0); c.position.set(-3 + i * 0.18, 0.2, 0); rem.add(marcar(c, "lamela")); cols.push(c); }
    const cla = new THREE.Group(); rem.add(cla); const cc = new THREE.Mesh(new THREE.SphereGeometry(0.6, 26, 18), mat(0xe5484d, { transparent: true, opacity: 0.85 })); cc.scale.set(1.2, 0.75, 1); cla.add(cc); for (let i = 0; i < 5; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 9), mat(0x7a1518)); n.position.set(-0.4 + i * 0.2, 0.2 + (i % 2) * 0.12, 0.42); cla.add(n); } marcar(cla, "osteoclasto");
    const blas = Array.from({ length: 5 }, () => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.32, 0.4), mat(CORES.roxo)); rem.add(marcar(b, "osteoblasto")); return b; });
    const rC = rotulo("osteoclasto", { cor: "#C22A30", altura: 0.36 }), rO = rotulo("osteoblastos", { cor: "#3815E8", altura: 0.36 }); rem.add(rC, rO);
    // cálcio
    const cal = new THREE.Group(); cena.add(cal); const bl = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.3, 1.4), mat(cOs)); bl.position.y = -1.6; cal.add(marcar(bl, "lamela"));
    const vs = tubo([-2.7, 1.3, 0], [2.7, 1.3, 0], 0.75, mat(0xff7a80, { transparent: true, opacity: 0.35, depthWrite: false })); cal.add(marcar(vs, "vaso"));
    const ions = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), mat(CORES.menta, { emissive: 0x0f3b2f })); m.userData.f = i / 26; m.userData.x = (ale(i, 12) - 0.5) * 4.6; cal.add(marcar(m, "calcio")); return m; });
    const rH = [rotulo("paratormônio: cálcio vai ao sangue", { cor: "#C22A30", altura: 0.36 }), rotulo("calcitonina: cálcio fica no osso", { cor: "#1C8D70", altura: 0.36 })]; rH.forEach((r) => { r.position.set(0, 2.7, 0); cal.add(r); });
    const rL = [["sangue", 1.3, "#C22A30"], ["osso", -1.6, "#8A6700"]].map(([n, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.34, depthTest: false }); r.position.set(-1.9, y, 0.9); cal.add(r); return r; });
    return {
      animar(dt, passo, t) {
        bone.visible = passo === 0; ost.visible = passo === 1; esp.visible = passo === 2; rem.visible = passo === 3; cal.visible = passo === 4;
        if (passo === 0) bone.rotation.y = Math.sin(t * 0.4) * 0.25;
        if (passo === 2) { esp.rotation.y = Math.sin(t * 0.3) * 0.3; hem.forEach((h, i) => { h.position.set(h.userData.o[0] + Math.sin(t * 0.8 + i) * 0.12, h.userData.o[1] + Math.cos(t * 0.7 + i * 2) * 0.12, h.userData.o[2]); }); }
        if (passo === 3) {
          const x = -2.6 + ((t % 12) / 12) * 7.4; const prof = (cx) => (cx > x + 0.1 ? 0 : cx > x - 2.2 ? -0.62 * suave(limitar((x + 0.1 - cx) / 0.5)) * (1 - 0.95 * suave(limitar((x - 1 - cx) / 1.2))) : -0.03);
          cols.forEach((c) => { const p = prof(c.position.x); c.position.y = 0.2 + p; c.scale.y = (2.4 + p) / 2.4; c.material.color.setHex(c.position.x < x - 1 ? 0xcfe9dc : cOs); });
          cla.position.set(x, 0.42 - 0.15, 0); rC.position.set(limitar((x + 2.4) / 4.8) * 4.8 - 2.4, 1.5, 0); const vis = x < 3; cla.visible = rC.visible = vis;
          blas.forEach((b, i) => { const bx = x - 1.15 - i * 0.33; b.position.set(bx, 0.2 + prof(bx) + 0.17, 0.3); b.visible = bx > -3 && bx < 3; }); rO.position.set(limitar((x + 0.4) / 4.4) * 4.4 - 2.2, 0.98, 0.2); rO.visible = x > -0.6;
          rC.position.y = 1.65;
        }
        if (passo === 4) { const alta = t % 12 < 6; rH[0].visible = alta; rH[1].visible = !alta; ions.forEach((m) => { const f = (m.userData.f + t * 0.16) % 1; const y = alta ? -1.5 + f * 2.8 : 1.3 - f * 2.8; m.position.set(m.userData.x, y, 0.75 * Math.sin(Math.PI * limitar(f)) + 0.2 + (y < -0.9 ? 0.5 : 0)); }); }
      },
    };
  },
});
