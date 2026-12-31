// Ficha interativa: impulso no neurônio, sinapse com o músculo e contração do sarcômero
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  dendrito: { nome: "Dendritos", curto: "Dendritos", texto: "Prolongamentos ramificados que recebem os sinais de outras células." },
  corpo: { nome: "Corpo celular", curto: "Corpo celular", texto: "Contém o núcleo e a maior parte das organelas do neurônio." },
  axonio: { nome: "Axônio", curto: "Axônio", texto: "Prolongamento que conduz o impulso até os terminais." },
  mielina: { nome: "Bainha de mielina", curto: "Mielina", texto: "Isola o axônio e acelera o impulso, que salta entre os nódulos de Ranvier. No sistema nervoso periférico, é formada pelas células de Schwann." },
  terminal: { nome: "Terminais do axônio", curto: "Terminais", texto: "Guardam vesículas com neurotransmissores." },
  impulso: { nome: "Impulso nervoso", texto: "Onda de despolarização: canais se abrem e o sódio entra na célula." },
  vesicula: { nome: "Vesículas", texto: "Contêm acetilcolina, liberada por exocitose quando o impulso chega e o cálcio entra no terminal." },
  neurotransmissor: { nome: "Acetilcolina", texto: "Neurotransmissor que leva a ordem do neurônio motor ao músculo esquelético." },
  receptor: { nome: "Receptores", texto: "Proteínas da membrana da fibra muscular às quais a acetilcolina se liga." },
  fibra: { nome: "Membrana da fibra muscular", texto: "Também chamada de sarcolema. Propaga o estímulo pela fibra." },
  actina: { nome: "Actina", texto: "Filamento fino, preso à linha Z. Desliza sobre a miosina." },
  miosina: { nome: "Miosina", texto: "Filamento grosso, com cabeças que se prendem à actina e a puxam, com gasto de ATP." },
  linhaz: { nome: "Linha Z", texto: "Limite do sarcômero. Na contração, as duas linhas Z se aproximam." },
  calcio: { nome: "Cálcio", texto: "Sai do retículo sarcoplasmático e libera na actina os pontos de ligação com a miosina." },
};
const PASSOS = [
  { titulo: "O neurônio", texto: "O sinal chega pelos dendritos, passa pelo corpo celular e segue pelo axônio. Toque em cada parte.", cam: [0, 1.2, 10], olhar: [0, 0, 0] },
  { titulo: "1. O impulso percorre o axônio", texto: "Nos axônios com mielina, o impulso salta de um nódulo de Ranvier a outro. É a condução saltatória, muito mais rápida.", cam: [0, 1, 10], olhar: [0.2, 0, 0] },
  { titulo: "2. A sinapse", texto: "No terminal, as vesículas liberam acetilcolina na fenda. Ela se liga aos receptores da fibra muscular. O sinal só passa em um sentido.", cam: [0, 0.6, 8.5], olhar: [0, 0, 0] },
  { titulo: "3. O cálcio é liberado", texto: "O estímulo percorre a fibra, e o retículo sarcoplasmático libera cálcio. A actina fica pronta para se ligar à miosina.", cam: [0, 1, 9.5], olhar: [0, 0, 0] },
  { titulo: "4. O sarcômero encurta", texto: "A miosina puxa a actina, com gasto de ATP. Os filamentos deslizam e as linhas Z se aproximam. Repare: nenhum filamento encurta.", cam: [0, 1, 9.5], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["dendrito", "corpo", "axonio", "mielina", "terminal"], passos: PASSOS, envolventes: ["corpo", "terminal"],
  rotuloComecar: "Disparar o impulso ›", girarNoInicio: false, distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const V = (p) => new THREE.Vector3(...p); const ale = (i, k = 1) => { const x = Math.sin(i * 73.3 * k + 2.1) * 43758.5; return x - Math.floor(x); };
    const neu = new THREE.Group(); cena.add(neu); const mN = mat(0x8f7dff), mD = mat(0x6f5cff);
    const X0 = -2.7; const cp = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 20), mat(0x8f7dff, { transparent: true, opacity: 0.8 })); cp.position.x = X0; neu.add(marcar(cp, "corpo"));
    const nc = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 14), mat(CORES.roxoEsc)); nc.position.set(X0, 0, 0.1); neu.add(marcar(nc, "corpo"));
    for (let i = 0; i < 7; i++) { const a = Math.PI * 0.42 + (i / 6) * Math.PI * 1.16, z = (ale(i) - 0.5) * 0.9; const p1 = [X0 + Math.cos(a) * 0.5, Math.sin(a) * 0.5, z * 0.4], p2 = [X0 + Math.cos(a) * 1.1, Math.sin(a) * 1.15, z]; neu.add(marcar(tubo(p1, p2, 0.08, mD), "dendrito")); for (const s of [-0.35, 0.35]) neu.add(marcar(tubo(p2, [X0 + Math.cos(a + s) * 1.65, Math.sin(a + s) * 1.7, z * 1.4], 0.045, mD), "dendrito")); }
    neu.add(marcar(tubo([X0 + 0.5, 0, 0], [2.6, 0, 0], 0.09, mN), "axonio"));
    const nos = []; for (let i = 0; i < 5; i++) { const x = -1.75 + i * 0.88; const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.32, 8, 18), mat(CORES.menta)); m.rotation.z = Math.PI / 2; m.position.x = x + 0.05; neu.add(marcar(m, "mielina")); nos.push(x - 0.39); } nos.push(2.3);
    for (const [y, z] of [[0.95, 0], [0.35, 0.5], [-0.35, -0.4], [-0.95, 0.1]]) { const c = new THREE.CatmullRomCurve3([V([2.55, 0, 0]), V([2.95, y * 0.55, z * 0.6]), V([3.5, y, z])]); neu.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.055, 8), mN), "terminal")); const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), mat(CORES.laranja)); b.position.set(3.55, y, z); neu.add(marcar(b, "terminal")); }
    const imp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 14), mat(0xffe34d, { emissive: 0xffc400, emissiveIntensity: 0.9, transparent: true, opacity: 0.85 })); neu.add(marcar(imp, "impulso"));
    // sinapse
    const sin = new THREE.Group(); cena.add(sin); const perf = [[0.001, 0.55], [0.9, 0.5], [1.7, 0.75], [1.85, 1.25], [1.2, 1.9], [0.55, 2.4], [0.45, 3.4]].map((p) => new THREE.Vector2(...p));
    sin.add(marcar(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(perf).getPoints(50).map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y)), 44), mat(0x9a8cff, { transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })), "terminal"));
    const ves = Array.from({ length: 8 }, (_, i) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), mat(CORES.laranja, { transparent: true, opacity: 0.6 }))); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(CORES.menta)); b.position.set((ale(k, 3) - 0.5) * 0.22, (ale(k, 4) - 0.5) * 0.22, (ale(k, 5) - 0.5) * 0.22); g.add(b); } const a = i * 0.8; g.userData.o = [Math.cos(a) * (0.5 + (i % 2) * 0.55), 1.15 + (i % 3) * 0.3, Math.sin(a) * 0.8]; sin.add(marcar(g, "vesicula")); return g; });
    const fm = new THREE.Mesh(new THREE.BoxGeometry(5, 0.5, 2.6), mat(0xe58a8a)); fm.position.y = -1.35; sin.add(marcar(fm, "fibra"));
    const recs = Array.from({ length: 7 }, (_, i) => { const g = new THREE.Group(); for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.35, 6, 10), mat(CORES.roxo)); b.position.x = s * 0.11; g.add(b); } g.position.set(-1.8 + i * 0.6, -1.0, i % 2 ? 0.7 : 0.1); sin.add(marcar(g, "receptor")); return g; });
    const nts = Array.from({ length: 36 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mat(CORES.menta, { emissive: 0x0f3b2f })); m.userData.a = [(ale(i, 6) - 0.5) * 1.8, 0.45, (ale(i, 7) - 0.5) * 1.2]; const r = recs[i % 7].position; m.userData.b = [r.x + (ale(i, 8) - 0.5) * 0.2, -0.72, r.z + (ale(i, 9) - 0.5) * 0.2]; sin.add(marcar(m, "neurotransmissor")); return m; });
    [["terminal do axônio", 0, 3.1, "#6F5CFF"], ["fibra muscular", 0, -1.95, "#B8404A"]].forEach(([n, x, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.36, depthTest: false }); r.position.set(x, y, 1.4); sin.add(r); });
    // sarcômero
    const sar = new THREE.Group(); cena.add(sar); const mA = mat(CORES.roxo), mM = mat(CORES.laranja), mZ = mat(CORES.verde); const lados = {}; const LA = 1.75;
    for (const s of [-1, 1]) { const g = new THREE.Group(); lados[s] = g; sar.add(g); const z = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.1, 1.6), mZ); g.add(marcar(z, "linhaz")); for (const y of [-1.2, -0.4, 0.4, 1.2]) for (const zz of [-0.45, 0.45]) g.add(marcar(tubo([0, y, zz], [-s * LA, y, zz], 0.055, mA), "actina")); }
    const cab = []; for (const y of [-0.8, 0, 0.8]) for (const zz of [-0.45, 0.45]) { sar.add(marcar(tubo([-1.35, y, zz], [1.35, y, zz], 0.12, mM), "miosina")); for (let i = 0; i < 8; i++) { const x = -1.2 + i * 0.343; if (Math.abs(x) < 0.12) continue; for (const d of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), mM); c.position.set(x, y + d * 0.2, zz); c.userData = { ...c.userData, x, y0: y + d * 0.2, d, l: Math.sign(x), f: ale(i, 31) }; sar.add(marcar(c, "miosina")); cab.push(c); } } }
    const cas = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mat(CORES.menta, { emissive: 0x0f3b2f })); m.userData.p = [(ale(i, 21) - 0.5) * 3.8, (ale(i, 22) - 0.5) * 2.8, (ale(i, 23) - 0.5) * 1.6]; sar.add(marcar(m, "calcio")); return m; });
    const ret = []; for (const y of [-2.05, 2.05]) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 3.4, 8, 16), mat(0x9fd8ff, { transparent: true, opacity: 0.7 })); m.rotation.z = Math.PI / 2; m.position.y = y; sar.add(m); ret.push(m); }
    const rS = [["cálcio", 0, 2.6, "#1C8D70"], ["linha Z", 0, -2.65, "#1C8D70"], ["linha Z", 0, -2.65, "#1C8D70"], ["contraído", 0, 2.7, "#B85F00"], ["relaxado", 0, 2.7, "#3815E8"]].map(([n, x, y, c]) => { const r = rotulo(n, { cor: c, altura: 0.38 }); r.position.set(x, y, 0.4); sar.add(r); return r; });
    return {
      animar(dt, passo, t) {
        neu.visible = passo <= 1; sin.visible = passo === 2; sar.visible = passo >= 3; imp.visible = passo === 1;
        if (passo === 1) { const f = (t % 3.2) / 3.2; if (f < 0.12) imp.position.set(X0, 0, 0); else if (f < 0.8) { const u = ((f - 0.12) / 0.68) * (nos.length - 0.001), i = Math.floor(u); imp.position.set(nos[i], 0, 0); } else imp.position.set(3.3, 0, 0); imp.scale.setScalar((f >= 0.8 ? 2 : f < 0.12 ? 2.4 : 1) * (0.9 + 0.15 * Math.sin(t * 20))); }
        if (passo === 2) {
          const f = (t % 7) / 7; ves.forEach((g, i) => { const d = i < 4 ? suave(limitar(f / 0.25)) : 0; g.position.set(g.userData.o[0], g.userData.o[1] * (1 - d) + 0.72 * d, g.userData.o[2]); g.visible = !(i < 4 && f > 0.28 && f < 0.92); });
          nts.forEach((m, i) => { const s = suave(limitar((f - 0.27 - (i % 6) * 0.015) / 0.35)); m.visible = f > 0.27 && f < 0.9; const { a, b } = m.userData; m.position.set(a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s); });
          fm.material.emissive.setHex(f > 0.65 && f < 0.88 ? 0x6a3a00 : 0);
        }
        if (passo >= 3) {
          const c = passo === 4 ? suave(limitar(Math.sin(t * 1.1 - 1) * 0.9 + 0.5)) : 0; const zx = 2.35 - 0.5 * c;
          for (const s of [-1, 1]) lados[s].position.x = s * zx; rS[1].position.x = -zx; rS[2].position.x = zx;
          ret.forEach((r) => (r.visible = passo === 3)); cas.forEach((m, i) => { const s = passo === 3 ? suave(limitar((t - 0.6 - (i % 8) * 0.12) / 2)) : 1; const p = m.userData.p; m.visible = passo === 3 || c > 0.1; m.position.set(p[0], (p[1] > 0 ? 2.05 : -2.05) * (1 - s) + p[1] * s, p[2]); });
          cab.forEach((h) => { const u = h.userData; const g = passo === 4 ? Math.sin(t * 6 + u.f * 6) : 0; h.position.set(u.x - u.l * 0.06 * g, u.y0 + (passo === 4 ? u.d * 0.06 : 0), h.position.z); });
          rS[0].visible = passo === 3; rS[1].visible = rS[2].visible = true; rS[3].visible = passo === 4 && c > 0.7; rS[4].visible = passo === 4 && c < 0.3;
        }
      },
    };
  },
});
