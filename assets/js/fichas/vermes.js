// Ficha interativa: esponja (fluxo de água), hidra (cnidócitos), planária × lombriga (tubo digestório) e cercárias da esquistossomose
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  esponja: { nome: "Esponja (porífero)", curto: "Esponja", texto: "Sem tecidos verdadeiros. A água entra pelos poros, passa pelo átrio e sai pelo ósculo, no alto." },
  coanocito: { nome: "Coanócitos", texto: "Células com flagelo e colarinho que revestem o interior da esponja, criam a corrente de água e capturam alimento." },
  hidra: { nome: "Hidra (cnidário)", curto: "Hidra", texto: "Pólipo de água doce, com simetria radial e tentáculos ao redor da boca." },
  cnidocito: { nome: "Cnidócitos", texto: "Células urticantes dos tentáculos. O nematocisto dispara um filamento que injeta veneno na presa." },
  planaria: { nome: "Planária (platelminto)", curto: "Planária", texto: "Corpo achatado, com cefalização (ocelos). O tubo digestório é incompleto: o alimento entra e os restos saem pela mesma abertura." },
  lombriga: { nome: "Lombriga (nematódeo)", curto: "Lombriga", texto: "Corpo cilíndrico. Tubo digestório completo: o alimento entra pela boca e os restos saem pelo ânus." },
  caramujo: { nome: "Caramujo Biomphalaria", texto: "Hospedeiro intermediário do esquistossomo. Libera as cercárias na água." },
  cercaria: { nome: "Cercárias", texto: "Larvas com cauda bifurcada que nadam e penetram pela pele de quem entra na água contaminada." },
};

const PASSOS = [
  { titulo: "Do mais simples ao mais complexo", texto: "Esponja, hidra, planária e lombriga. Gire e toque em cada animal.", cam: [0, 3.5, 12], olhar: [0, 1, 0] },
  { titulo: "1. A esponja filtra a água", texto: "Os coanócitos batem os flagelos e puxam a água pelos poros. Ela passa pelo átrio, deixa o alimento e sai pelo ósculo.", cam: [-5.5, 2.8, 8], olhar: [-5.5, 1.6, 0] },
  { titulo: "2. A hidra dispara os cnidócitos", texto: "Quando uma presa toca o tentáculo, os nematocistos disparam e injetam veneno. Os tentáculos levam a presa até a boca.", cam: [-1.6, 2.8, 7], olhar: [-1.6, 2.1, 0] },
  { titulo: "3. Tubo incompleto × completo", texto: "Na planária, o alimento entra e os restos saem pela mesma abertura. Na lombriga, o alimento atravessa o corpo: entra pela boca e sai pelo ânus.", cam: [3.5, 4.5, 6], olhar: [3.5, 0.3, 0] },
  { titulo: "4. As cercárias da esquistossomose", texto: "O caramujo libera cercárias na água. Elas nadam e penetram pela pele de quem entra em lagoas contaminadas.", cam: [0, 2.5, 8], olhar: [0, -0.4, 4] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["esponja", "hidra", "planaria", "lombriga", "coanocito", "cnidocito"],
  passos: PASSOS,
  rotuloComecar: "Ver em ação ›",
  distMin: 3, distMax: 30,
  envolventes: ["esponja"],
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const fundo = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 4), mat(0xd8c9a3)); fundo.position.y = -0.1; cena.add(fundo);

    // ESPONJA
    const esp = new THREE.Group(); esp.position.x = -5.5; cena.add(esp);
    const parede = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.2, 2.8, 28, 1, true), mat(0xf2b450, { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })); parede.position.y = 1.4; esp.add(marcar(parede, "esponja"));
    const poros = []; for (let i = 0; i < 26; i++) { const a = Math.random() * Math.PI * 2, y = 0.3 + Math.random() * 2.3, r = 1.2 - (y / 2.8) * 0.3; const p = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 6, 12), mat(0x8a5a2a)); p.position.set(Math.cos(a) * r, y, Math.sin(a) * r); p.lookAt(0, y, 0); esp.add(marcar(p, "esponja")); poros.push({ a, y, r }); }
    const coan = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, y = 0.5 + (i % 4) * 0.55; const c = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 8, 1, true), mat(CORES.roxo)); c.position.set(Math.cos(a) * 0.82, y, Math.sin(a) * 0.82); c.rotation.z = Math.PI / 2; c.lookAt(0, y, 0); esp.add(marcar(c, "coanocito")); return c; });
    const gotas = Array.from({ length: 40 }, (_, i) => { const g = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), mat(0x4aa3ff, { emissive: 0x0a3a7a })); g.userData = { p: poros[i % poros.length], f: Math.random() }; esp.add(g); return g; });
    const rEsp = R("esponja", "#B8860B", -5.5, 3.4, 0), rOsc = R("ósculo: a água sai", "#0A7FB5", -5.5, 3.7, 0, 0.32), rPor = R("poros: a água entra", "#0A7FB5", -3.6, 0.9, 0.6, 0.32);

    // HIDRA
    const hid = new THREE.Group(); hid.position.x = -1.8; cena.add(hid);
    const mHid = mat(0x8fd14f);
    hid.add(marcar(tubo([0, 0, 0], [0, 2, 0], 0.22, mHid), "hidra"));
    const tent = Array.from({ length: 6 }, (_, i) => { const g = new THREE.Group(); g.position.y = 2; g.rotation.y = (i / 6) * Math.PI * 2; hid.add(g); const segs = []; let pai = g; for (let k = 0; k < 5; k++) { const s = new THREE.Group(); s.position.y = k ? 0.3 : 0; s.rotation.z = k ? 0.12 : -0.7; pai.add(s); s.add(marcar(tubo([0, 0, 0], [0, 0.3, 0], 0.045, mHid), "hidra")); for (let n = 0; n < 2; n++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), mat(0xf4f4ff)); c.position.set(0.04, 0.1 + n * 0.12, 0); s.add(marcar(c, "cnidocito")); } segs.push(s); pai = s; } return segs; });
    const presa = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), mat(0xe5484d)); hid.add(presa);
    const dardos = Array.from({ length: 6 }, () => { const d = tubo([0, 0, 0], [0.25, 0, 0], 0.012, mat(0xffffff, { emissive: 0x888888 })); hid.add(d); return d; });
    const rHid = R("hidra", "#2F9E4F", -1.8, 3.6, 0), rCni = R("cnidócitos disparam", "#E5484D", -1.8, 3.6, 0, 0.32);

    // PLANÁRIA (incompleto) e LOMBRIGA (completo)
    const pla = new THREE.Group(); pla.position.set(2.2, 0.2, 0); cena.add(pla);
    const corpoP = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), mat(0x9b7b5b, { transparent: true, opacity: 0.6, depthWrite: false })); corpoP.scale.set(0.5, 0.08, 1.4); pla.add(marcar(corpoP, "planaria"));
    [-0.15, 0.15].forEach((x) => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(0x141414)); o.position.set(x, 0.1, -1.0); pla.add(marcar(o, "planaria")); });
    const tuboP = tubo([0, 0.05, 0.1], [0, 0.05, 0.5], 0.06, mat(0xe07a00)); pla.add(marcar(tuboP, "planaria"));
    [[-0.25, -0.8], [0.25, -0.8], [-0.25, 0.9], [0.25, 0.9]].forEach(([x, z]) => pla.add(marcar(tubo([0, 0.05, 0.1], [x, 0.05, z], 0.04, mat(0xe07a00)), "planaria")));
    const lom = new THREE.Group(); lom.position.set(4.9, 0.3, 0); cena.add(lom);
    const curvaL = new THREE.CatmullRomCurve3([[0, 0, -1.6], [0.25, 0, -0.8], [-0.2, 0, 0], [0.25, 0, 0.8], [0, 0, 1.6]].map((p) => new THREE.Vector3(...p)));
    lom.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(curvaL, 60, 0.2, 14), mat(0xf2c6b8, { transparent: true, opacity: 0.55, depthWrite: false })), "lombriga"));
    lom.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(curvaL, 60, 0.07, 8), mat(0xe07a00)), "lombriga"));
    const comidaP = Array.from({ length: 6 }, (_, i) => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(0x2fbf71)); c.userData.f = i / 6; pla.add(c); return c; });
    const comidaL = Array.from({ length: 8 }, (_, i) => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(0x2fbf71)); c.userData.f = i / 8; lom.add(c); return c; });
    const rPla = R("planária: incompleto", "#7A5232", 2.2, 1.3, 0, 0.34), rLom = R("lombriga: completo", "#C2262B", 4.9, 1.3, 0, 0.34), rBoca = R("boca", "#141414", 4.9, 0.7, -1.9, 0.3), rAnus = R("ânus", "#141414", 4.9, 0.7, 1.9, 0.3);

    // ÁGUA, CARAMUJO, CERCÁRIAS E PERNA
    const lago = new THREE.Group(); lago.position.set(0, -0.6, 4); cena.add(lago);
    const agua = new THREE.Mesh(new THREE.BoxGeometry(7, 1.2, 2.5), mat(0x4aa3ff, { transparent: true, opacity: 0.25, depthWrite: false })); lago.add(agua);
    const car = new THREE.Group(); car.position.set(-2.2, -0.3, 0); lago.add(car);
    const concha = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.14, 12, 24), mat(0x8a5a2a)); concha.rotation.y = Math.PI / 2; concha.position.y = 0.2; car.add(marcar(concha, "caramujo"));
    const pe = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.6, 6, 10), mat(0xb59a7a)); pe.rotation.z = Math.PI / 2; pe.position.y = -0.05; car.add(marcar(pe, "caramujo"));
    const perna = tubo([2.2, -0.6, 0], [2.2, 2.2, 0], 0.32, mat(0xe0b08a)); lago.add(perna);
    const cerc = Array.from({ length: 10 }, (_, i) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat(0xffffff))); g.add(tubo([0, 0, 0], [-0.18, 0, 0], 0.015, mat(0xffffff))); g.userData.f = i / 10; lago.add(marcar(g, "cercaria")); return g; });
    const rCar = R("caramujo", "#8A5A2A", -2.2, 0.6, 4.6, 0.32), rCer = R("cercárias → pele", "#3815E8", 0.4, 0.6, 4.6, 0.32);

    return {
      animar(dt, passo, t) {
        rEsp.visible = rHid.visible = passo === 0;
        // esponja
        const e1 = passo === 1;
        gotas.forEach((g) => { g.visible = e1; const c = (t * 0.25 + g.userData.f) % 1, p = g.userData.p; if (c < 0.4) { const k = c / 0.4, r = p.r + 0.6 - k * (p.r + 0.6); g.position.set(Math.cos(p.a) * r, p.y, Math.sin(p.a) * r); } else { const k = (c - 0.4) / 0.6; g.position.set(0, p.y + (3.4 - p.y) * k, 0); } });
        coan.forEach((c, i) => (c.scale.setScalar(1 + 0.2 * Math.sin(t * 10 + i))));
        rOsc.visible = rPor.visible = e1;
        // hidra
        const h2 = passo === 2, c2 = (t % 6) / 6;
        const pega = h2 ? suave(limitar((c2 - 0.3) / 0.3)) : 0;
        tent.forEach((segs, i) => segs.forEach((s, k) => (s.rotation.z = (k ? 0.12 : -0.7) + Math.sin(t * 1.5 + i + k) * 0.08 + (i === 0 && k ? pega * 0.35 : 0))));
        presa.visible = h2 && c2 < 0.9;
        presa.position.set(1.4 - pega * 1.3, 2.6 - pega * 0.4 + (c2 > 0.6 ? -(c2 - 0.6) * 1.5 : 0), 0);
        const dispara = h2 && c2 > 0.22 && c2 < 0.4;
        dardos.forEach((d, i) => { d.visible = dispara; d.position.set(0.7 + (i % 3) * 0.12, 2.5 + Math.floor(i / 3) * 0.15, 0.05); d.scale.x = limitar((c2 - 0.22) / 0.08); });
        rCni.visible = h2;
        // tubos digestórios
        const d3 = passo === 3;
        comidaP.forEach((c) => { c.visible = d3; const k = (t * 0.3 + c.userData.f) % 1; const ida = k < 0.5; const s = ida ? k * 2 : 2 - k * 2; c.position.set(0, ida ? -0.12 : 0.15, 0.5 - s * 0.4 + (ida ? 0 : 0)); c.material.color.setHex(ida ? 0x2fbf71 : 0x8a5a2a); });
        comidaL.forEach((c) => { c.visible = d3; const k = (Math.max(0, t) * 0.2 + c.userData.f) % 1; c.position.copy(curvaL.getPoint(k)); c.position.y += 0.02; c.material.color.setHex(k < 0.6 ? 0x2fbf71 : 0x8a5a2a); });
        rPla.visible = rLom.visible = rBoca.visible = rAnus.visible = d3 || passo === 0;
        rBoca.visible = rAnus.visible = d3;
        // cercárias
        const c4 = passo === 4;
        lago.visible = c4;
        cerc.forEach((g) => { const k = (t * 0.2 + g.userData.f) % 1; g.position.set(-2 + k * 4, -0.1 + Math.sin(k * 12 + g.userData.f * 9) * 0.2, (g.userData.f - 0.5) * 1.2 * (1 - k)); g.rotation.y = Math.sin(t * 10 + g.userData.f * 9) * 0.4; g.visible = c4 && k < 0.97; });
        rCar.visible = rCer.visible = c4;
      },
    };
  },
});
