// Ficha interativa: o cloroplasto, a fase clara nos tilacoides e o ciclo de Calvin no estroma
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  membrana: { nome: "Membranas do cloroplasto", curto: "Membranas", texto: "O cloroplasto tem duas membranas, uma externa e uma interna." },
  granum: { nome: "Granum (pilha de tilacoides)", curto: "Tilacoides", texto: "Bolsas achatadas empilhadas. Nas suas membranas ficam a clorofila e os fotossistemas: é onde ocorre a fase clara." },
  estroma: { nome: "Estroma", curto: "Estroma", texto: "Fluido interno do cloroplasto, com enzimas como a rubisco, DNA e ribossomos próprios. Nele ocorre o ciclo de Calvin." },
  luz: { nome: "Luz", texto: "A energia luminosa é absorvida pela clorofila, principalmente nas cores azul-violeta e vermelha." },
  agua: { nome: "Água (H₂O)", texto: "Quebrada na fotólise: fornece elétrons e hidrogênios e libera o oxigênio." },
  o2: { nome: "Gás oxigênio (O₂)", texto: "Produto da fotólise da água. Sai do cloroplasto e da folha pelos estômatos." },
  atp: { nome: "ATP", texto: "Produzido na fase clara (fotofosforilação) e gasto no ciclo de Calvin." },
  nadph: { nome: "NADPH", texto: "Transportador de hidrogênios carregado na fase clara. Fornece hidrogênios para formar o açúcar no ciclo de Calvin." },
  co2: { nome: "Gás carbônico (CO₂)", texto: "Entra pelos estômatos e é fixado pela rubisco no ciclo de Calvin." },
  calvin: { nome: "Ciclo de Calvin", texto: "Sequência de reações no estroma que fixa o CO₂ e forma açúcares, usando ATP e NADPH." },
  glicose: { nome: "Glicose", texto: "Açúcar produzido a partir dos açúcares do ciclo de Calvin. Pode virar sacarose, amido ou celulose." },
};

const PASSOS = [
  { titulo: "O cloroplasto", texto: "Metade de um cloroplasto aberto. Veja as pilhas de tilacoides (grana) e o estroma ao redor. Toque nas partes.", cam: [0, 4, 12], olhar: [0, 0, 0] },
  { titulo: "1. A luz chega", texto: "A clorofila das membranas dos tilacoides absorve a luz. A energia excita elétrons e começa a fase clara.", cam: [-2, 4, 9], olhar: [-1.2, 0, 0] },
  { titulo: "2. Fotólise da água", texto: "Para repor os elétrons, a água é quebrada. O oxigênio da água sai como O₂: é o oxigênio que respiramos.", cam: [-2, 3, 8.5], olhar: [-1.6, 0.5, 0] },
  { titulo: "3. ATP e NADPH", texto: "A fase clara produz ATP (laranja) e NADPH (roxo). Eles seguem para o estroma, onde serão gastos.", cam: [0, 4, 10], olhar: [0.4, 0, 0] },
  { titulo: "4. Ciclo de Calvin", texto: "No estroma, a rubisco fixa o CO₂ e o ciclo de Calvin, usando ATP e NADPH, forma açúcares que dão origem à glicose. ADP e NADP⁺ voltam aos tilacoides.", cam: [3.5, 3.5, 8.5], olhar: [2.6, 0, 0] },
  { titulo: "5. Entradas e saídas", texto: "Entram luz, água e CO₂. Saem O₂ e glicose. 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (equação simplificada).", cam: [0, 4, 14], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["membrana", "granum", "estroma"],
  passos: PASSOS,
  envolventes: ["membrana", "estroma"],
  soBotao: [],
  rotuloComecar: "Acender a luz ›",
  distMin: 3, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const clo = new THREE.Group(); cena.add(clo);
    const meia = (r, m) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24, Math.PI, Math.PI, 0, Math.PI), m); s.scale.set(2.1, 1, 1); return s; };
    clo.add(marcar(meia(2.3, mat(0x6fcf7a, { side: THREE.DoubleSide, transparent: true, opacity: 0.35, depthWrite: false })), "membrana"));
    clo.add(marcar(meia(2.15, mat(0x9ee39f, { side: THREE.DoubleSide, transparent: true, opacity: 0.3, depthWrite: false })), "membrana"));
    const estroma = new THREE.Mesh(new THREE.SphereGeometry(2.1, 32, 16), mat(0xd7f5d0, { transparent: true, opacity: 0.18, depthWrite: false })); estroma.scale.set(2.1, 1, 1); clo.add(marcar(estroma, "estroma"));
    const mTil = mat(0x2fa84f), discos = [];
    const grana = [[-3, -0.3, -0.4], [-1.6, 0.4, 0.2], [-0.2, -0.4, -0.2], [1.2, 0.5, 0.3]];
    grana.forEach(([x, y, z]) => {
      for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.14, 24), mTil); d.position.set(x, y - 0.5 + i * 0.19, z); clo.add(marcar(d, "granum")); discos.push(d); }
    });
    for (let i = 0; i < grana.length - 1; i++) clo.add(marcar(tubo([grana[i][0], grana[i][1] - 0.1, grana[i][2]], [grana[i + 1][0], grana[i + 1][1] - 0.1, grana[i + 1][2]], 0.05, mTil), "granum"));
    const R = (t, cor, x, y, z = 0.4, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const rTil = R("tilacoides (fase clara)", "#1C8D70", -1.6, 1.7), rEst = R("estroma (ciclo de Calvin)", "#4F8A3C", 2.8, 1.5);

    // luz
    const mLuz = mat(0xfff2a8, { emissive: 0xffd84a, emissiveIntensity: 1, transparent: true, opacity: 0.6 });
    const raios = grana.map(([x, y, z]) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4, 8), mLuz); r.position.set(x + 0.8, y + 2.4, z); r.rotation.z = 0.4; cena.add(marcar(r, "luz")); return r; });
    // água e O2
    const bola = (r, cor, parte) => marcar(new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat(cor)), parte);
    const aguas = Array.from({ length: 4 }, (_, i) => { const g = bola(0.17, 0x4aa3ff, "agua"); g.userData.f = i / 4; cena.add(g); return g; });
    const o2s = Array.from({ length: 4 }, (_, i) => { const g = new THREE.Group(); g.add(bola(0.16, 0xe5484d, "o2")); const b = bola(0.16, 0xe5484d, "o2"); b.position.x = 0.24; g.add(b); g.userData.f = i / 4; cena.add(g); return g; });
    // ATP e NADPH
    const atps = Array.from({ length: 5 }, (_, i) => { const g = bola(0.17, CORES.laranja, "atp"); g.userData.f = i / 5; cena.add(g); return g; });
    const nadphs = Array.from({ length: 4 }, (_, i) => { const g = bola(0.2, 0x7a3fd1, "nadph"); g.userData.f = i / 4 + 0.1; cena.add(g); return g; });
    // ciclo de Calvin
    const calvin = new THREE.Group(); calvin.position.set(2.8, -0.3, 0.3); cena.add(calvin);
    const anel = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.06, 8, 40), mat(0x4f8a3c)); calvin.add(marcar(anel, "calvin"));
    const contas = Array.from({ length: 6 }, (_, i) => { const c = bola(0.15, 0xf2c94c, "calvin"); calvin.add(c); return c; });
    const co2s = Array.from({ length: 3 }, (_, i) => { const g = new THREE.Group(); g.add(bola(0.15, 0x555566, "co2")); for (const s of [-1, 1]) { const o = bola(0.12, 0xe5484d, "co2"); o.position.x = s * 0.22; g.add(o); } g.userData.f = i / 3; cena.add(g); return g; });
    const glic = marcar(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 6), mat(0xff7eb6)), "glicose"); glic.rotation.x = Math.PI / 2; cena.add(glic);
    const rCalvin = R("ciclo de Calvin", "#4F8A3C", 2.8, 0.9);
    const rEntra = R("entram: luz, H₂O, CO₂", "#2C7BD6", -3.2, 3.4, 0, 0.5), rSai = R("saem: O₂, glicose", "#E5484D", 3.2, 3.4, 0, 0.5);

    const ciclo = (t, vel, f) => (t * vel + f) % 1;
    return {
      animar(dt, passo, t) {
        const luz = passo >= 1;
        raios.forEach((r, i) => { r.visible = luz; r.material.opacity = 0.35 + 0.25 * Math.sin(t * 4 + i); });
        discos.forEach((d) => { if (!d.material.userData.clonado) { d.material = d.material.clone(); d.material.userData.clonado = true; } if (passo === 1 || passo === 2) d.material.emissive.setHex(Math.sin(t * 3) > -0.2 ? 0x1f5a10 : 0x0); else if (passo !== 0) d.material.emissive.setHex(0); });
        rTil.visible = passo === 1 || passo === 2 || passo === 3;
        rEst.visible = passo === 3;
        // fotólise
        const foto = passo === 2 || passo === 5;
        aguas.forEach((g, i) => { g.visible = foto; const s = ciclo(t, 0.3, g.userData.f); const [x, y, z] = grana[i % 4]; g.position.set(x - 1 + s, y - 2.2 + s * 2, z + 0.6); g.scale.setScalar(1 - suave(limitar((s - 0.8) / 0.2))); });
        o2s.forEach((g, i) => { g.visible = foto; const s = ciclo(t, 0.3, g.userData.f + 0.5); const [x, y, z] = grana[i % 4]; g.position.set(x + 0.2, y + 0.4 + s * 3.2, z + 0.6); });
        // ATP e NADPH viajam para o estroma
        const carga = passo === 3 || passo === 4;
        [...atps, ...nadphs].forEach((g, i) => { g.visible = carga; const s = ciclo(t, 0.25, g.userData.f); const [x, y, z] = grana[i % 4]; g.position.set(x + (2.8 - x) * s, y + (-0.3 - y) * s + Math.sin(s * Math.PI) * 0.8, z + 0.5); g.scale.setScalar(carga && passo === 4 ? 1 - s * 0.6 : 1); });
        // Calvin
        const cal = passo >= 3;
        calvin.visible = cal;
        calvin.rotation.z = -t * 0.8;
        contas.forEach((c, i) => { const a = (i / 6) * Math.PI * 2; c.position.set(Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0); });
        rCalvin.visible = passo === 4;
        const fixa = passo === 4 || passo === 5;
        co2s.forEach((g) => { g.visible = fixa; const s = ciclo(t, 0.3, g.userData.f); g.position.set(6.2 - s * 3.4, 2.6 - s * 2.9, 0.4); g.scale.setScalar(1 - suave(limitar((s - 0.85) / 0.15))); });
        glic.visible = fixa;
        const g2 = ciclo(t, 0.25, 0);
        glic.position.set(3.2 + g2 * 3, -0.6 - g2 * 2, 0.5); glic.rotation.y = t;
        rEntra.visible = rSai.visible = passo === 5;
        clo.rotation.y = passo === 0 ? Math.sin(t * 0.35) * 0.35 : 0;
      },
    };
  },
});
