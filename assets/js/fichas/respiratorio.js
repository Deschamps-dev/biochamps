// Ficha interativa: tórax, diafragma, ar e trocas gasosas no alvéolo
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, tubinho, curva, fila, grupo, nome, ale } from "./formas.js";

const PARTES = {
  traqueia: { nome: "Traqueia", texto: "Tubo com anéis de cartilagem em forma de C, que a mantêm aberta. Seus cílios empurram o muco para cima." },
  bronquio: { nome: "Brônquios e bronquíolos", curto: "Brônquios", texto: "A traqueia se divide em dois brônquios, que se ramificam até os bronquíolos e os alvéolos." },
  pulmaoD: { nome: "Pulmão direito", texto: "Tem três lobos. Na tela, fica à sua esquerda, porque a pessoa está de frente para você." },
  pulmaoE: { nome: "Pulmão esquerdo", texto: "Tem dois lobos e é um pouco menor, pois divide espaço com o coração." },
  diafragma: { nome: "Diafragma", texto: "Músculo que separa o tórax do abdome. Ao contrair, desce e aumenta o espaço dos pulmões." },
  costela: { nome: "Costelas", texto: "Protegem os pulmões. Os músculos intercostais, entre elas, ajudam a expandir o tórax." },
  alveolo: { nome: "Alvéolo", texto: "Bolsa de parede muito fina, cercada de capilares. Existem milhões em cada pulmão." },
  capilar: { nome: "Capilar", texto: "O sangue chega rico em CO₂ (azul no desenho) e sai rico em O₂ (vermelho)." },
};
const PASSOS = [
  { titulo: "O tórax por dentro", texto: "Toque na traqueia, nos brônquios, nos pulmões e no diafragma. O tórax está respirando devagar.", cam: [0, 0.4, 8.8], olhar: [0, 0, 0] },
  { titulo: "1. Inspiração", texto: "O diafragma contrai e desce, e as costelas sobem. O volume aumenta, a pressão nos pulmões cai e o ar entra.", cam: [0, 0.2, 8.8], olhar: [0, 0, 0] },
  { titulo: "2. Expiração", texto: "O diafragma relaxa e sobe. O volume diminui, a pressão aumenta e o ar sai. Em repouso, não há gasto de força muscular.", cam: [0, 0.2, 8.8], olhar: [0, 0, 0] },
  { titulo: "3. Chegada ao alvéolo", texto: "Este é um alvéolo ampliado, aberto para você ver dentro. A parede dele e a do capilar são finas e úmidas.", cam: [0.6, 1.2, 8], olhar: [0, 0, 0] },
  { titulo: "4. Hematose", texto: "O oxigênio (vermelho) passa para o sangue, e o gás carbônico (azul) passa para o ar. É difusão: cada gás vai de onde há mais para onde há menos.", cam: [0, 0.4, 6.8], olhar: [0, -0.3, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["traqueia", "bronquio", "pulmaoD", "pulmaoE", "diafragma", "costela"], passos: PASSOS, envolventes: ["costela", "pulmaoD", "pulmaoE", "alveolo"],
  rotuloComecar: "Respirar ›", girarNoInicio: false, distMin: 3, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide, torax = grupo(cena), alv = grupo(cena);
    const rosa = (o) => mat(0xf08a98, { transparent: true, opacity: o, side: D, depthWrite: false });
    torax.add(marcar(tuboVar([[0, 3.6, 0], [0, 2.4, 0], [0, 1.15, 0]], (u) => 0.21 + 0.035 * Math.sin(u * 90), mat(0xf3e2c0), 110, 20), "traqueia"));
    const mB = mat(0xe9cf9c), ramos = [];
    const ramo = (p, dir, comp, r, n) => { const f = [p[0] + dir[0] * comp, p[1] + dir[1] * comp, p[2] + dir[2] * comp]; torax.add(marcar(tubinho([p, [(p[0] + f[0]) / 2 + 0.03, (p[1] + f[1]) / 2 + 0.04, (p[2] + f[2]) / 2], f], r, mB, false, 8), "bronquio")); if (!n) { torax.add(marcar(esfera(0.1, mat(0xff9fb0), f, [1, 1, 1], 10), "bronquio")); ramos.push(f); return; } [-0.55, 0.45].forEach((a, i) => { const c = Math.cos(a), s = Math.sin(a), z = dir[2] + (i ? 0.35 : -0.3); const v = new THREE.Vector3(dir[0] * c - dir[1] * s, dir[0] * s + dir[1] * c, z).normalize(); ramo(f, [v.x, v.y, v.z], comp * 0.74, r * 0.66, n - 1); }); };
    ramo([0, 1.2, 0], [-0.82, -0.57, 0], 1.05, 0.14, 4); ramo([0, 1.2, 0], [0.86, -0.51, 0], 1.0, 0.13, 4);
    // pulmões: ápice estreito e base larga
    const pulm = (s, k, id) => { const g = new THREE.SphereGeometry(1, 40, 32), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const larg = 0.62 + 0.42 * (1 - (y + 1) / 2); x *= larg; z *= larg * 0.95; if (x * s < 0) x *= 0.72; if (id === "pulmaoE" && x < 0 && y < 0.1 && y > -0.75) x *= 0.45; if (y < -0.6) y = -0.6 - (y + 0.6) * -0.35 - 0.1 * (x * x); p.setXYZ(i, x * 1.95 * k, y * 1.95 + 0.25, z * 1.25); } g.computeVertexNormals(); const m = new THREE.Mesh(g, rosa(0.36)); const h = grupo(torax, m); h.position.x = s * 1.5; return marcar(h, id); };
    const pD = pulm(-1, 1, "pulmaoD"), pE = pulm(1, 0.9, "pulmaoE");
    const dg = new THREE.SphereGeometry(2.55, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2); const dia = new THREE.Mesh(dg, mat(0xb8323c, { side: D })); dia.scale.set(1, 0.4, 0.62); dia.position.y = -2.3; torax.add(marcar(dia, "diafragma"));
    const cost = grupo(torax), mC = mat(0xf5efe0, { transparent: true, opacity: 0.5 });
    for (let i = 0; i < 6; i++) { const r = 1.75 + 0.95 * Math.sin((i + 1.2) / 7 * Math.PI * 0.62), y = 1.65 - i * 0.65; [-1, 1].forEach((s) => { const pts = Array.from({ length: 9 }, (_, j) => { const a = -0.6 + j * 0.34; return [s * Math.cos(a - 0.2) * r, y - 0.35 * Math.sin(a) + 0.05, Math.sin(a) * r * 0.72]; }); cost.add(tubinho(pts, 0.065, mC, false, 40)); }); }
    marcar(cost, "costela");
    // ar
    const caminhos = ramos.filter((_, i) => i % 4 === 0).map((f) => curva([[0, 4.4, 0], [0, 2.5, 0], [0, 1.2, 0], [f[0] * 0.55, 0.2 + f[1] * 0.35, f[2] * 0.4], f]));
    const ar = Array.from({ length: 48 }, (_, i) => { const m = esfera(0.075, mat(0x2c7bd6, { emissive: 0x0a2a66 }), [0, 0, 0], [1, 1, 1], 10); torax.add(m); return m; });
    const rI = nome(torax, "diafragma desce ↓", [0, -3.35, 0.8], "#A3202A", 0.42), rE = nome(torax, "diafragma sobe ↑", [0, -3.35, 0.8], "#A3202A", 0.42), rAr = nome(torax, "ar entra", [1.35, 3.6, 0], "#2C7BD6", 0.42), rAs = nome(torax, "ar sai", [1.2, 3.6, 0], "#2C7BD6", 0.42);
    // alvéolo aberto na frente
    const cas = new THREE.Mesh(new THREE.SphereGeometry(1.9, 48, 32, 0.95 + Math.PI / 2, Math.PI * 2 - 1.9, 0, Math.PI), mat(0xffb3bd, { side: D, transparent: true, opacity: 0.75 })); cas.rotation.y = 0; alv.add(marcar(cas, "alveolo"));
    alv.add(marcar(tuboVar([[0, 3.6, 0], [0, 2.7, 0], [0, 1.8, 0]], () => 0.42, mat(0xffb3bd, { side: D, transparent: true, opacity: 0.75 }), 12, 24), "alveolo"));
    const pCap = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1.08 + 0.84 * (i / 16)); return [Math.cos(a) * 2.25, Math.sin(a) * 2.25, 0.35]; }); pCap.unshift([-3.6, 0.9, 0.2]); pCap.push([3.6, 0.9, 0.2]);
    const cCap = curva(pCap);
    [[0, 0.5, 0x4a63d8], [0.5, 1, 0xd8323c]].forEach(([a, b, c]) => { const pts = Array.from({ length: 20 }, (_, i) => cCap.getPointAt(a + (b - a) * i / 19).toArray()); alv.add(marcar(tuboVar(pts, () => 0.32, mat(c, { transparent: true, opacity: 0.35, side: D, depthWrite: false }), 40, 18), "capilar")); });
    const cAz = new THREE.Color(0x5a4aa0), cVm = new THREE.Color(0xd3222a);
    const hem = fila(alv, 13, cCap, () => esfera(0.24, mat(0xd3222a), [0, 0, 0], [1, 0.42, 1], 18), { vel: 0.055 });
    const gas = Array.from({ length: 40 }, (_, i) => { const o2 = i % 2 === 0; const m = esfera(0.085, mat(o2 ? 0xff3b3b : 0x3b6bff, { emissive: o2 ? 0x550808 : 0x081a66 }), [0, 0, 0], [1, 1, 1], 12); alv.add(m); m.userData = { o2, a: Math.PI * (1.12 + 0.76 * ale(i, 3)), f: ale(i, 5) }; return m; });
    nome(alv, "ar do alvéolo", [0, 0.9, 0.6], "#3815E8", 0.36); const rG = [nome(alv, "O₂", [-1.0, -0.2, 1.2], "#C22020", 0.42), nome(alv, "CO₂", [1.0, -0.2, 1.2], "#2450C8", 0.42)]; nome(alv, "sangue", [0, -2.95, 0.6], "#A3202A", 0.36);
    return {
      animar(dt, passo, t) {
        torax.visible = passo < 3; alv.visible = passo >= 3;
        let insp; // 0 = vazio, 1 = cheio
        if (passo === 0) insp = 0.5 - 0.5 * Math.cos(t * 1.3); else { const f = (t % 4.2) / 3.2; insp = suave(limitar(f)); if (passo === 2) insp = 1 - insp; }
        const e = 0.92 + 0.13 * insp; [pD, pE].forEach((p) => { p.scale.set(e, 0.93 + 0.13 * insp, e); p.position.y = 0.12 - 0.16 * insp; });
        dia.scale.y = 0.42 - 0.24 * insp; dia.position.y = -2.3; cost.scale.set(0.97 + 0.05 * insp, 1, 0.97 + 0.07 * insp); cost.position.y = 0.12 * insp;
        const sobe = passo === 0 ? Math.sin(t * 1.3) < 0 : passo === 2;
        ar.forEach((m, i) => { m.visible = torax.visible && (passo > 0 ? (t % 4.2) < 3.4 : true); const c = caminhos[i % caminhos.length]; let u = (ale(i, 4) + (passo === 0 ? insp : (t % 4.2) * 0.3)) % 1; if (passo === 2) u = 1 - u; const p = c.getPointAt(u); m.position.set(p.x + (ale(i, 6) - 0.5) * 0.15, p.y, p.z + (ale(i, 7) - 0.5) * 0.15); });
        rI.visible = rAr.visible = passo === 1; rE.visible = rAs.visible = passo === 2;
        hem.andar(t, passo >= 3); hem.ms.forEach((m, i) => m.material.color.copy(cAz).lerp(cVm, suave(limitar((((i / 13 + t * 0.055) % 1) - 0.3) / 0.4))));
        gas.forEach((m) => { m.visible = passo === 4; const d = m.userData, f = (d.f + t * 0.16) % 1, r = d.o2 ? 0.4 + 1.85 * f : 2.25 - 1.85 * f; m.position.set(Math.cos(d.a) * r, Math.sin(d.a) * r, 0.4); m.scale.setScalar(Math.min(1, Math.sin(Math.PI * f) * 3) + 0.01); });
        rG.forEach((r) => (r.visible = passo === 4));
      },
    };
  },
});
