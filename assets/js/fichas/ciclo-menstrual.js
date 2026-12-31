// Ficha interativa: útero, tubas e ovários em corte e os 28 dias do ciclo menstrual
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  utero: { nome: "Útero (miométrio)", curto: "Útero", texto: "Órgão muscular que abriga o embrião e o feto. O miométrio é a camada de músculo liso." },
  endometrio: { nome: "Endométrio", curto: "Endométrio", texto: "Revestimento interno do útero. Cresce com os estrogênios, é mantido pela progesterona e descama na menstruação." },
  tuba: { nome: "Tuba uterina", curto: "Tubas", texto: "Capta o ovócito. É onde costuma ocorrer a fecundação." },
  ovario: { nome: "Ovário", curto: "Ovários", texto: "Amadurece os ovócitos e produz estrogênios e progesterona." },
  colo: { nome: "Colo do útero e vagina", curto: "Colo do útero", texto: "O colo é a parte inferior do útero e se abre na vagina, canal que o liga ao exterior." },
  foliculo: { nome: "Folículo", texto: "Conjunto de células que envolve o ovócito e produz estrogênios." },
  ovocito: { nome: "Ovócito II", texto: "Liberado na ovulação, vive cerca de 24 horas se não for fecundado." },
  luteo: { nome: "Corpo lúteo", texto: "Formado pelo folículo rompido. Produz progesterona e estrogênios." },
  hormonio: { nome: "Hormônios", texto: "As barras mostram de forma simplificada quem está em alta em cada momento." },
  embriao: { nome: "Embrião", texto: "Se houver fecundação, ele se implanta no endométrio cerca de 6 dias depois e passa a produzir hCG." },
};
const PASSOS = [
  { titulo: "Os órgãos internos", texto: "Modelo em corte e simplificado. Toque no útero, no endométrio, nas tubas e nos ovários.", cam: [0, 0.6, 11], olhar: [0, 0, 0] },
  { titulo: "1. Dias 1 a 5: menstruação", texto: "O endométrio descama. O FSH estimula novos folículos a crescer no ovário.", cam: [0, 0.4, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "2. Dias 6 a 13: o folículo cresce", texto: "Um folículo se destaca e produz estrogênios. O endométrio volta a crescer.", cam: [0, 0.4, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "3. Dia 14: ovulação", texto: "O pico de LH rompe o folículo. O ovócito II é liberado e captado pela tuba. Em ciclos reais, esse dia varia.", cam: [0, 0.4, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "4. Dias 15 a 28: corpo lúteo", texto: "O folículo rompido vira corpo lúteo e produz progesterona, que mantém o endométrio espesso e rico em vasos.", cam: [0, 0.4, 11.5], olhar: [0, 0.3, 0] },
  { titulo: "5. E depois?", texto: "Sem gravidez, o corpo lúteo regride, os hormônios caem e um novo ciclo começa. Com gravidez, o embrião se implanta e o hCG mantém o corpo lúteo.", cam: [0, 0.4, 11.5], olhar: [0, 0.3, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["utero", "endometrio", "tuba", "ovario", "colo"], passos: PASSOS,
  rotuloComecar: "Começar o ciclo ›", girarNoInicio: false, distMin: 4, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const org = new THREE.Group(); cena.add(org); org.position.y = 0.6;
    // contorno do corte: meio perfil do útero (x>=0), de cima para baixo
    const ext = [[0, 1.55], [0.7, 1.55], [1.3, 1.25], [1.35, 0.75], [1.05, 0], [0.7, -0.8], [0.5, -1.3], [0.5, -1.9]];
    const forma = (pts, esc = 1, dy = 0) => { const v = pts.map(([x, y]) => new THREE.Vector2(x * esc, y)); const s = new THREE.Shape(); const c = new THREE.SplineCurve(v).getPoints(40); s.moveTo(-c[0].x, c[0].y + dy); c.forEach((p) => s.lineTo(p.x, p.y + dy)); [...c].reverse().forEach((p) => s.lineTo(-p.x, p.y + dy)); return s; };
    const extr = (s, prof, m, z) => { const g = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3 }), m); g.position.z = z; return g; };
    org.add(marcar(extr(forma(ext), 0.7, mat(0xe58aa0), -0.7), "utero"));
    const cav = [[0, 1.0], [0.5, 1.02], [0.72, 0.85], [0.5, 0.2], [0.25, -0.5], [0.1, -1], [0.08, -1.15]];
    const endo = extr(forma(cav), 0.14, mat(0xc02942), 0); org.add(marcar(endo, "endometrio"));
    const cavi = extr(forma(cav), 0.06, mat(0x5a0f1f), 0.16); org.add(cavi);
    const vag = extr(forma([[0, -1.85], [0.42, -1.9], [0.45, -2.6], [0.4, -3.3]]), 0.5, mat(0xf0b3bf), -0.6); org.add(marcar(vag, "colo"));
    const canal = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 1.7, 6, 10), mat(0x8a2338)); canal.position.set(0, -2.1, 0); org.add(marcar(canal, "colo"));
    const curvas = {};
    for (const s of [-1, 1]) {
      const c = new THREE.CatmullRomCurve3([[1.15, 1.15, -0.3], [1.8, 1.65, -0.3], [2.6, 1.7, -0.3], [3.15, 1.2, -0.3], [3.1, 0.75, -0.2]].map(([x, y, z]) => new THREE.Vector3(s * x, y, z)));
      curvas[s] = c; org.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.16, 12), mat(0xeb9aae)), "tuba"));
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const f = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.4, 8), mat(0xeb9aae)); f.position.set(s * 3.1 + Math.cos(a) * 0.2, 0.6, -0.2 + Math.sin(a) * 0.2); f.rotation.z = Math.PI + Math.cos(a) * 0.5; org.add(marcar(f, "tuba")); }
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 20), mat(0xf6d9a8, { transparent: true, opacity: 0.75 })); o.scale.set(1.15, 0.8, 0.8); o.position.set(s * 2.35, 0.15, -0.2); org.add(marcar(o, "ovario"));
    }
    const fol = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), mat(CORES.verde)); fol.position.set(2.55, 0.25, 0.15); org.add(marcar(fol, "foliculo"));
    const lut = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), mat(0xf2b600)); lut.position.copy(fol.position); org.add(marcar(lut, "luteo"));
    const ovo = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), mat(CORES.menta, { emissive: 0x0f3b2f })); org.add(marcar(ovo, "ovocito"));
    const emb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), mat(CORES.menta, { emissive: 0x0f3b2f })); emb.position.set(0.42, 0.72, 0.3); org.add(marcar(emb, "embriao"));
    const gotas = Array.from({ length: 9 }, (_, i) => { const g = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mat(0xc02942)); g.userData.f = i / 9; org.add(marcar(g, "endometrio")); return g; });
    // barras de hormônios
    const bar = new THREE.Group(); cena.add(bar); bar.position.set(-1.8, -4.1, 0);
    const hs = [["FSH", 0x6f5cff], ["LH", 0xe07a00], ["estrogênios", 0x1c8d70], ["progesterona", 0xd9a300]].map(([n, cor], i) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(1, 0.22, 0.22), mat(cor)); b.position.y = 0.75 - i * 0.36; bar.add(marcar(b, "hormonio"));
      const r = rotulo(n, { cor: "#" + cor.toString(16).padStart(6, "0"), altura: 0.36 }); r.position.set(-1.05, 0.75 - i * 0.36, 0); bar.add(r); b.userData.v = 0.2; return b;
    });
    const dias = ["", "dias 1 a 5", "dias 6 a 13", "dia 14", "dias 15 a 28", "sem gravidez", "com gravidez"].map((t) => { if (!t) return null; const r = rotulo(t, { cor: t === "com gravidez" ? "#1C8D70" : "#3815E8", altura: 0.46 }); r.position.set(0, 3.1, 0); cena.add(r); return r; });
    const alvoH = [[0.5, 0.2, 0.2, 0.1], [0.75, 0.25, 0.25, 0.1], [0.4, 0.3, 0.9, 0.1], [0.65, 1, 0.55, 0.15], [0.2, 0.2, 0.6, 0.95], [0.4, 0.2, 0.15, 0.1], [0.1, 0.1, 0.9, 1]];
    return {
      animar(dt, passo, t, k) {
        const grav = passo === 5 && t % 10 > 5; const est = passo === 5 && grav ? 6 : passo;
        dias.forEach((r, i) => r && (r.visible = i === est)); bar.visible = passo > 0;
        hs.forEach((b, i) => { b.userData.v += (alvoH[est][i] - b.userData.v) * k; b.scale.x = b.userData.v * 3.2; b.position.x = 0.05 + b.userData.v * 1.6; });
        let e = 1; const s = suave(limitar(t / 3));
        if (passo === 1) e = 1 - 0.55 * s; if (passo === 2) e = 0.45 + 0.4 * s; if (passo === 3) e = 0.85; if (passo === 4) e = 0.85 + 0.25 * s; if (passo === 5) e = grav ? 1.12 : 1.1 - 0.6 * limitar((t % 10) / 4);
        // a cavidade (escura) encolhe quando o endométrio (vermelho) fica mais espesso
        const c = 0.95 - 0.55 * e; cavi.scale.set(c, 0.82 + 0.1 * c, 1);
        gotas.forEach((g) => { g.visible = passo === 1 || (passo === 5 && !grav && t % 10 > 2); const f = (g.userData.f + t * 0.12) % 1; g.position.set(Math.sin(g.userData.f * 30) * 0.1, 0.4 - f * 3.6, 0.32); });
        fol.visible = [0, 1, 2].includes(passo) || (passo === 3 && t < 1); fol.scale.setScalar(passo === 2 ? 0.45 + 0.55 * s : passo === 3 ? 1 : 0.45);
        lut.visible = (passo === 3 && t >= 1) || passo === 4 || passo === 5; lut.scale.setScalar(passo === 3 ? 0.7 : passo === 4 ? 0.8 + 0.4 * s : grav ? 1.2 : 1.2 - 0.9 * limitar((t % 10) / 4));
        ovo.visible = passo === 3 && t >= 1;
        if (ovo.visible) { const p = limitar((t - 1) / 5); if (p < 0.2) ovo.position.lerpVectors(fol.position, new THREE.Vector3(3.1, 0.6, 0.05), p / 0.2); else { ovo.position.copy(curvas[1].getPoint(1 - ((p - 0.2) / 0.8) * 0.6)); ovo.position.z = 0; } }
        emb.visible = grav;
      },
    };
  },
});
