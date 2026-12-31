// Ficha interativa: zigoto, segmentação, blástula, gástrula e nêurula (modelo do tipo anfioxo)
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const ECTO = 0x3815e8, MESO = 0xe5484d, ENDO = 0xf2b600;
const PARTES = {
  ecto: { nome: "Ectoderme", curto: "Ectoderme", texto: "Folheto externo. Origina a epiderme, os pelos, as unhas e o sistema nervoso." },
  meso: { nome: "Mesoderme", curto: "Mesoderme", texto: "Folheto do meio. Origina músculos, ossos, derme, sangue, vasos, rins e gônadas." },
  endo: { nome: "Endoderme", curto: "Endoderme", texto: "Folheto interno. Reveste o tubo digestório e as vias respiratórias e origina fígado e pâncreas." },
  tubo: { nome: "Tubo neural", curto: "Tubo neural", texto: "Dobra da ectoderme que origina o encéfalo e a medula espinal." },
  noto: { nome: "Notocorda", curto: "Notocorda", texto: "Bastão de sustentação do embrião, presente em todos os cordados." },
  zigoto: { nome: "Zigoto", texto: "Primeira célula do novo organismo, formada na fecundação (2n)." },
  zona: { nome: "Envoltório do ovo", texto: "Protege o embrião nas primeiras divisões. Nos mamíferos é a zona pelúcida." },
  blastomero: { nome: "Blastômero", texto: "Cada célula formada na segmentação. A cada divisão, fica menor." },
  blastocele: { nome: "Blastocele", texto: "Cavidade com líquido no interior da blástula." },
  arquentero: { nome: "Arquêntero", texto: "Intestino primitivo, que se abre para fora pelo blastóporo." },
  blastoporo: { nome: "Blastóporo", texto: "Abertura do arquêntero. Origina a boca nos protostômios e o ânus nos deuterostômios." },
};
const PASSOS = [
  { titulo: "Um embrião de cordado em corte", texto: "Modelo simplificado de uma nêurula cortada ao meio. Toque nos folhetos, no tubo neural e na notocorda.", cam: [2.5, 2, 9], olhar: [0, 0, 0] },
  { titulo: "1. Zigoto", texto: "Tudo começa com uma única célula. Ela vai se dividir por mitoses.", cam: [0, 1, 8], olhar: [0, 0, 0] },
  { titulo: "2. Segmentação e mórula", texto: "2, 4, 8, 16 células... O embrião quase não cresce: os blastômeros ficam cada vez menores, até formar a mórula, uma esfera maciça.", cam: [0, 1, 8], olhar: [0, 0, 0] },
  { titulo: "3. Blástula", texto: "As células se organizam em volta de uma cavidade com líquido, a blastocele. O modelo está cortado para você ver o interior.", cam: [0, 1, 8], olhar: [0, 0, 0] },
  { titulo: "4. Gastrulação", texto: "Uma parte das células dobra para dentro. Surgem a camada interna, o arquêntero e o blastóporo. Depois se forma a mesoderme.", cam: [1.5, 1.2, 8.5], olhar: [0, 0, 0] },
  { titulo: "5. Neurulação", texto: "A ectoderme do dorso se dobra e se fecha: é o tubo neural, futuro sistema nervoso. Abaixo dele fica a notocorda.", cam: [0, 1.6, 8.5], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["ecto", "meso", "endo", "tubo", "noto"], passos: PASSOS, envolventes: ["zona", "blastocele"],
  rotuloComecar: "Começar do zigoto ›", girarNoInicio: false, distMin: 4, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide, R = 2;
    const zona = new THREE.Mesh(new THREE.SphereGeometry(R + 0.25, 36, 26), mat(0x9a8cff, { transparent: true, opacity: 0.16, depthWrite: false })); cena.add(marcar(zona, "zona"));
    const zig = new THREE.Group(); cena.add(zig); zig.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(R, 36, 26), mat(0xffc48a, { transparent: true, opacity: 0.85 })), "zigoto"));
    const nz = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 16), mat(CORES.laranja)); nz.position.z = 1.7; zig.add(marcar(nz, "zigoto"));
    // estágios da segmentação: 2, 4, 8, 16, 32 células com volume total constante
    const pos = { 2: [[-1, 0, 0], [1, 0, 0]], 4: [[-1, 1, 0], [1, 1, 0], [-1, -1, 0], [1, -1, 0]], 8: [] };
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) pos[8].push([x, y, z]);
    const esfera = (n) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), f = i * 2.39996; return [Math.cos(f) * r, y, Math.sin(f) * r]; });
    pos[16] = [[0, 0, 0], ...esfera(15)]; pos[40] = [...esfera(8).map((p) => p.map((v) => v * 0.45)), ...esfera(32)];
    const esc = { 2: [0.95, 1.2], 4: [0.8, 1.05], 8: [0.72, 0.98], 16: [1.3, 0.72], 40: [1.55, 0.5] };
    const cores = [0xffc48a, 0xffb26b, 0xffd2a3];
    const est = [2, 4, 8, 16, 40].map((n) => { const g = new THREE.Group(); pos[n].forEach((p, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(esc[n][1], 22, 16), mat(cores[i % 3])); b.position.set(...p.map((v) => v * esc[n][0])); g.add(marcar(b, "blastomero")); }); cena.add(g); const r = rotulo(n === 40 ? "mórula" : n + " células", { cor: "#3815E8", altura: 0.42 }); r.position.y = 2.75; g.add(r); return g; });
    // blástula cortada
    const bla = new THREE.Group(); cena.add(bla);
    esfera(230).forEach((p, i) => { if (p[2] > 0.25) return; const b = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 9), mat(cores[i % 3])); b.position.set(...p.map((v) => v * 1.9)); bla.add(marcar(b, "blastomero")); });
    bla.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(1.6, 28, 20), mat(0x9fd8ff, { transparent: true, opacity: 0.35, depthWrite: false })), "blastocele"));
    const rB = rotulo("blastocele", { cor: "#2C7BD6", altura: 0.4, depthTest: false }); bla.add(rB);
    // gástrula: perfil girado (metade), animado pela profundidade da invaginação
    const gas = new THREE.Group(); cena.add(gas);
    const perfil = (f) => { const e = [], n = 26; for (let i = 0; i <= n; i++) { const a = Math.PI / 2 - (i / n) * (Math.PI - 0.36); e.push(new THREE.Vector2(Math.max(0.001, Math.cos(a) * 1.95), Math.sin(a) * 1.95)); } const d = []; const b = e[n]; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + 0.36 + (i / n) * (Math.PI - 0.36); const x = Math.cos(a) * 1.45, y = Math.sin(a) * 1.45; const y0 = b.y * (1 - 0.02 * i); d.push(new THREE.Vector2(Math.max(0.001, b.x * (1 - i / n) * (1 - f) + x * f), y0 * (1 - f) + y * f)); } return [e, d]; };
    const mE = mat(ECTO, { side: D }), mN = mat(ENDO, { side: D }), mM = mat(MESO, { side: D });
    const meia = (pts, m) => new THREE.Mesh(new THREE.LatheGeometry(pts, 48, Math.PI / 2, Math.PI), m);
    const mg1 = meia(perfil(0)[0], mE), mg2 = meia(perfil(0)[1], mN); gas.add(marcar(mg1, "ecto"), marcar(mg2, "endo"));
    const mes = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), mM); m.scale.y = 3; m.position.set(s * 1.7, 0.1, -0.05); gas.add(marcar(m, "meso")); return m; });
    const rG = [["arquêntero", 0, 0.3, "#8A6700"], ["blastóporo", 0, -2.5, "#3815E8"]].map(([n, x, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.4, depthTest: false }); r.position.set(x, y, 0.3); gas.add(r); return r; });
    // nêurula: corpo alongado em corte transversal
    const neu = new THREE.Group(); cena.add(neu);
    const anelS = (rx, ry, e) => { const s = new THREE.Shape(); s.absellipse(0, 0, rx, ry, 0, Math.PI * 2); const h = new THREE.Path(); h.absellipse(0, 0, rx - e, ry - e, 0, Math.PI * 2, true); s.holes.push(h); return s; };
    const ex = (s, m, p = 2.4) => { const g = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: p, bevelEnabled: false, curveSegments: 40 }), m); g.position.z = -p; return g; };
    neu.add(marcar(ex(anelS(1.75, 2.15, 0.16), mE), "ecto"));
    const en = ex(anelS(0.8, 0.75, 0.16), mN); en.position.y = -0.95; neu.add(marcar(en, "endo"));
    for (const s of [-1, 1]) { const m = ex(anelS(0.36, 0.95, 0.14), mM); m.position.set(s * 1.17, -0.35, -2.4); m.rotation.z = s * 0.08; neu.add(marcar(m, "meso")); const so = ex(anelS(0.36, 0.33, 0.2), mM); so.position.set(s * 0.82, 0.98, -2.4); neu.add(marcar(so, "meso")); }
    const no = ex((() => { const s = new THREE.Shape(); s.absellipse(0, 0, 0.24, 0.24, 0, Math.PI * 2); return s; })(), mat(CORES.verde)); no.position.y = 0.3; neu.add(marcar(no, "noto"));
    const mT = mat(0x7d68ff, { side: D });
    const placaN = (f) => { const pts = []; const larg = 0.75; for (let i = 0; i <= 30; i++) { const u = (i / 30 - 0.5) * 2; const a = -Math.PI / 2 + u * (Math.PI * 0.99); const x1 = Math.cos(a) * 0.4, y1 = 1.1 + Math.sin(a) * 0.4; pts.push(new THREE.Vector2(u * larg * (1 - f) + x1 * f, 1.86 * (1 - f) - 0.05 * (1 - f) * (1 - u * u) + y1 * f)); } const s = new THREE.Shape(); pts.forEach((p, i) => (i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y))); [...pts].reverse().forEach((p, j) => { const i = 30 - j, q = pts[Math.min(30, i + 1)], o = pts[Math.max(0, i - 1)]; const dx = q.x - o.x, dy = q.y - o.y, l = Math.hypot(dx, dy) || 1; s.lineTo(p.x - (dy / l) * 0.13, p.y + (dx / l) * 0.13); }); return new THREE.ExtrudeGeometry(s, { depth: 2.4, bevelEnabled: false }); };
    const tn = new THREE.Mesh(placaN(1), mT); tn.position.z = -2.4; neu.add(marcar(tn, "tubo"));
    let ultG = -1, ultN = 1;
    const rNe = [["tubo neural", 0, 2.75, "#6F5CFF"], ["notocorda", 2.5, 0.3, "#1C8D70"]].map(([n, x, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.38, depthTest: false }); r.position.set(x, y, 0.2); neu.add(r); return r; });
    return {
      animar(dt, passo, t) {
        neu.visible = passo === 0 || passo === 5; zig.visible = passo === 1; bla.visible = passo === 3; gas.visible = passo === 4; zona.visible = passo === 1 || passo === 2;
        const i = Math.min(4, Math.floor((t % 11) / 1.8)); est.forEach((g, j) => (g.visible = passo === 2 && j === i));
        if (passo === 1) zig.scale.setScalar(1 + 0.02 * Math.sin(t * 3));
        if (passo === 3) bla.rotation.y = Math.sin(t * 0.5) * 0.3;
        if (passo === 4) {
          const f = Math.round(suave(limitar((t - 0.6) / 3.5)) * 50) / 50;
          if (f !== ultG) { ultG = f; mg2.geometry.dispose(); mg2.geometry = new THREE.LatheGeometry(perfil(f)[1], 48, Math.PI / 2, Math.PI); }
          mes.forEach((m) => (m.visible = t > 4.6)); rG.forEach((r) => (r.visible = t > 4)); gas.rotation.y = Math.sin(t * 0.4) * 0.25;
        }
        if (neu.visible) {
          const f = passo === 0 ? 1 : Math.round(suave(limitar((t - 0.8) / 3.5)) * 50) / 50;
          if (f !== ultN) { ultN = f; tn.geometry.dispose(); tn.geometry = placaN(f); }
          rNe.forEach((r) => (r.visible = passo === 5 && f === 1));
        }
      },
    };
  },
});
