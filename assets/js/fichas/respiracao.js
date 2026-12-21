// Ficha interativa: glicólise, ciclo de Krebs, cadeia respiratória e fermentação
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  citosol: { nome: "Citosol", texto: "Parte fluida do citoplasma. Nele ocorre a glicólise e, quando falta O₂, a fermentação." },
  externa: { nome: "Membrana externa da mitocôndria", curto: "Membrana externa", texto: "Envolve a mitocôndria. Lisa e permeável a moléculas pequenas." },
  cristas: { nome: "Cristas (membrana interna)", curto: "Cristas", texto: "Dobras da membrana interna. Nelas ficam a cadeia respiratória e a ATP sintase." },
  matriz: { nome: "Matriz mitocondrial", curto: "Matriz", texto: "Interior da mitocôndria, com enzimas, DNA e ribossomos próprios. Nela ocorre o ciclo de Krebs." },
  glicose: { nome: "Glicose (6 carbonos)", texto: "Combustível da respiração. Na glicólise, é quebrada em duas moléculas de ácido pirúvico." },
  piruvato: { nome: "Ácido pirúvico (3 carbonos)", texto: "Produto da glicólise. Com O₂, entra na mitocôndria; sem O₂, é transformado no produto da fermentação." },
  krebs: { nome: "Ciclo de Krebs", texto: "Reações em ciclo na matriz. Libera CO₂ e carrega NAD e FAD com hidrogênios (NADH e FADH₂)." },
  co2: { nome: "CO₂", texto: "Liberado na formação do acetil-CoA e no ciclo de Krebs. É o gás carbônico que expiramos." },
  nadh: { nome: "NADH e FADH₂", texto: "Transportadores que levam elétrons e hidrogênios até a cadeia respiratória." },
  eletron: { nome: "Elétrons", texto: "Passam de proteína em proteína na cadeia respiratória, liberando energia para produzir ATP." },
  o2: { nome: "Gás oxigênio (O₂)", texto: "Aceptor final dos elétrons da cadeia respiratória. Recebe elétrons e H⁺ e forma água." },
  agua: { nome: "Água", texto: "Formada no fim da cadeia respiratória, quando o O₂ recebe elétrons e hidrogênios." },
  atp: { nome: "ATP", texto: "Energia pronta para uso. A maior parte é produzida pela ATP sintase, nas cristas." },
};

const PASSOS = [
  { titulo: "A respiração celular", texto: "À esquerda, o citosol; à direita, uma mitocôndria aberta. Toque nas partes.", cam: [0, 3, 12.5], olhar: [0, 0, 0] },
  { titulo: "1. Glicólise (citosol)", texto: "A glicose (6 carbonos) é quebrada em duas moléculas de ácido pirúvico (3 carbonos). Saldo: 2 ATP e 2 NADH. Não usa oxigênio.", cam: [-5, 2, 9.5], olhar: [-5, 0, 0] },
  { titulo: "2. Entrando na mitocôndria", texto: "Com oxigênio disponível, o ácido pirúvico entra na mitocôndria. Na matriz, perde um CO₂ e vira acetil-CoA.", cam: [-1, 3, 12], olhar: [-0.6, 0, 0] },
  { titulo: "3. Ciclo de Krebs (matriz)", texto: "O acetil-CoA entra no ciclo de Krebs. A cada volta saem 2 CO₂ e se formam NADH e FADH₂ (roxo), além de 1 ATP.", cam: [3, 2.5, 9.5], olhar: [3, 0.3, 0] },
  { titulo: "4. Cadeia respiratória (cristas)", texto: "NADH e FADH₂ entregam elétrons (amarelo) à cadeia nas cristas. No fim, o O₂ recebe os elétrons e forma água. A energia liberada produz muito ATP: cerca de 30 a 32 por glicose no total.", cam: [5, 2.5, 9.5], olhar: [4.6, 0.3, 0] },
  { titulo: "5. E sem oxigênio?", texto: "Sem O₂, a cadeia para e o piruvato fica no citosol: vira etanol e CO₂ (leveduras) ou ácido lático (músculo, lactobacilos). É a fermentação, que rende só 2 ATP por glicose.", cam: [-3.5, 3, 11.5], olhar: [-3.5, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["externa", "cristas", "matriz"],
  passos: PASSOS,
  envolventes: ["citosol", "externa", "matriz"],
  rotuloComecar: "Quebrar a glicose ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const bola = (r, cor, parte, extra) => marcar(new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat(cor, extra)), parte);
    const R = (t, cor, x, y, z = 0.6, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    // citosol
    const cit = new THREE.Mesh(new THREE.BoxGeometry(5, 4, 0.2), mat(0xe8e4ff, { transparent: true, opacity: 0.5 })); cit.position.set(-5, 0, -1.2); cena.add(marcar(cit, "citosol"));
    R("citosol", "#3815E8", -5, 2.5, -1, 0.45);
    // mitocôndria (meia cápsula)
    const mito = new THREE.Group(); mito.position.set(3, 0, 0); cena.add(mito);
    const mOut = mat(CORES.laranja, { side: THREE.DoubleSide, transparent: true, opacity: 0.45, depthWrite: false });
    const casca = new THREE.Mesh(new THREE.SphereGeometry(2, 48, 24, Math.PI, Math.PI, 0, Math.PI), mOut); casca.scale.set(1.8, 1.05, 1); mito.add(marcar(casca, "externa"));
    const mat2 = new THREE.Mesh(new THREE.SphereGeometry(1.85, 32, 16), mat(0xffe2bf, { transparent: true, opacity: 0.25, depthWrite: false })); mat2.scale.set(1.8, 1, 0.6); mat2.position.z = -0.6; mito.add(marcar(mat2, "matriz"));
    const mCr = mat(0xe07a00, { emissive: 0x2a1200 });
    const cristas = [-2.2, -1.1, 1.3, 2.4].map((x, i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2 - Math.abs(x) * 0.25, 1.2), mCr); c.position.set(x, i % 2 ? 0.45 : -0.45, -0.6); mito.add(marcar(c, "cristas")); return c; });
    R("mitocôndria", "#E07A00", 3, 2.6, 0, 0.45);
    // glicólise
    const glic = new THREE.Group(); glic.position.set(-5, 0, 0); cena.add(glic);
    const metades = [0, 1].map((i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.25, 6, 1, false, i * Math.PI, Math.PI), mat(0xff7eb6)); m.rotation.x = Math.PI / 2; glic.add(marcar(m, "glicose")); return m; });
    const rGl = R("glicose (6C)", "#D6457E", -5, 1.1), rPir = R("2 ácido pirúvico (3C)", "#D6457E", -5, -1.4), rATPg = R("+2 ATP  +2 NADH", "#E07A00", -5, 1.6, 0.6, 0.38);
    const pirs = [0, 1].map(() => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 3), mat(0xff7eb6)); p.rotation.x = Math.PI / 2; cena.add(marcar(p, "piruvato")); return p; });
    // Krebs
    const krebs = new THREE.Group(); krebs.position.set(3, 0, 0.1); cena.add(krebs);
    krebs.add(marcar(new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 8, 40), mat(CORES.roxo)), "krebs"));
    const contas = Array.from({ length: 6 }, (_, i) => { const c = bola(0.13, 0xf2c94c, "krebs"); const a = (i / 6) * Math.PI * 2; c.position.set(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0); krebs.add(c); return c; });
    const rKrebs = R("ciclo de Krebs", "#3815E8", 3, 1.15);
    const co2 = () => { const g = new THREE.Group(); g.add(bola(0.14, 0x555566, "co2")); for (const s of [-1, 1]) { const o = bola(0.11, 0xe5484d, "co2"); o.position.x = s * 0.2; g.add(o); } cena.add(g); return g; };
    const co2s = Array.from({ length: 4 }, co2);
    const nadhs = Array.from({ length: 5 }, () => { const n = bola(0.17, 0x7a3fd1, "nadh"); cena.add(n); return n; });
    // cadeia
    const eletrons = Array.from({ length: 6 }, () => { const e = bola(0.09, 0xffd84a, "eletron", { emissive: 0xffb000 }); cena.add(e); return e; });
    const o2 = new THREE.Group(); o2.add(bola(0.15, 0xe5484d, "o2")); { const b = bola(0.15, 0xe5484d, "o2"); b.position.x = 0.22; o2.add(b); } cena.add(o2);
    const aguas = Array.from({ length: 3 }, () => { const a = bola(0.15, 0x4aa3ff, "agua"); cena.add(a); return a; });
    const atps = Array.from({ length: 8 }, () => { const a = bola(0.13, CORES.laranja, "atp", { emissive: 0x3a1a00 }); cena.add(a); return a; });
    const rCad = R("O₂ + elétrons + H⁺ → H₂O", "#2C7BD6", 4.6, 2.0), rATPc = R("muito ATP", "#E07A00", 5.6, -1.6);
    const rFerm = R("etanol + CO₂ ou ácido lático", "#D6457E", -5, -2.3), rSemO2 = R("sem O₂", "#141414", 3, -2.6, 0.6, 0.5), rATPf = R("só 2 ATP", "#E07A00", -5, 1.6, 0.6, 0.38);
    const C = (t, v, f) => (t * v + f) % 1;

    return {
      animar(dt, passo, t) {
        // glicólise
        const parte = passo === 1 ? suave(limitar((t - 0.6) / 1.2)) : passo >= 2 ? 1 : 0;
        glic.visible = passo <= 1 || passo === 5;
        const sep = passo === 5 ? suave(limitar(t / 1)) : parte;
        metades.forEach((m, i) => (m.position.y = (i ? 1 : -1) * sep * 0.7));
        metades.forEach((m) => (m.visible = sep < 0.5));
        rGl.visible = passo === 1 && sep < 0.5;
        rPir.visible = passo === 1 && sep >= 0.5;
        rATPg.visible = passo === 1 && sep >= 0.5;
        pirs.forEach((p, i) => {
          p.visible = (passo === 1 && sep >= 0.5) || passo === 2 || passo === 5;
          let x = -5, y = (i ? 1 : -1) * 0.7;
          if (passo === 2) { const s = suave(limitar((t - 0.3) / 2.2)); x = -5 + s * 6.6; y = y * (1 - s) + (i ? 0.5 : -0.5) * s; p.scale.setScalar(1 - 0.35 * limitar((t - 2.5) / 0.5)); }
          else p.scale.setScalar(1);
          if (passo === 5) { const s = suave(limitar((t - 1.5) / 1)); p.material.color.setHex(s > 0.5 ? 0xb0b0c0 : 0xff7eb6); }
          p.position.set(x, y, 0.3);
        });
        rFerm.visible = rATPf.visible = passo === 5 && t > 2.3;
        rSemO2.visible = passo === 5;
        cristas.forEach((c) => { if (!c.material.userData.clonado) { c.material = c.material.clone(); c.material.userData.clonado = true; } c.material.opacity = 1; c.material.color.setHex(passo === 5 ? 0x9a9aa8 : 0xe07a00); });
        // CO2 saindo (passos 2 e 3)
        co2s.forEach((g, i) => {
          g.visible = (passo === 2 && t > 2.4 && i < 2) || passo === 3;
          const s = passo === 2 ? limitar((t - 2.4) / 1.5) : C(t, 0.35, i / 4);
          g.position.set(passo === 2 ? 1.6 : 3 + Math.cos(i * 1.6) * 0.8, (passo === 2 ? (i ? 0.5 : -0.5) : Math.sin(i * 1.6) * 0.8) + s * 2.6, 0.5 + s);
        });
        // Krebs
        krebs.visible = passo >= 2 && passo <= 4;
        krebs.rotation.z = passo === 3 ? -t * 1.2 : 0;
        rKrebs.visible = passo === 3;
        nadhs.forEach((n, i) => {
          n.visible = passo === 3 || passo === 4;
          const s = C(t, 0.3, i / 5);
          if (passo === 3) n.position.set(3 + Math.cos(i * 1.25) * (0.8 + s * 0.6), Math.sin(i * 1.25) * (0.8 + s * 0.6), 0.4);
          else { const alvo = cristas[i % 4].position; n.position.set(3 + (alvo.x) * s, alvo.y * s, 0.4 - s * 0.6); n.scale.setScalar(1 - s * 0.7); }
        });
        // cadeia respiratória ao longo da crista da direita
        const cr = cristas[3].position;
        eletrons.forEach((e, i) => { e.visible = passo === 4; const s = C(t, 0.4, i / 6); e.position.set(3 + cr.x + 0.15, cr.y - 1 + s * 2, -0.0); });
        o2.visible = passo === 4;
        const so = C(t, 0.3, 0);
        o2.position.set(3 + cr.x + 1.8 - so * 1.4, cr.y + 1.6 - so * 0.6, 0.2);
        aguas.forEach((a, i) => { a.visible = passo === 4; const s = C(t, 0.3, i / 3); a.position.set(3 + cr.x + 0.5 + s * 1.2, cr.y + 1.1 + s * 1.5, 0.3); });
        atps.forEach((a, i) => { a.visible = passo === 4; const s = C(t, 0.35, i / 8); a.position.set(3 + cr.x - 0.2 + Math.cos(i * 0.8) * s * 1.8, cr.y - 1 + Math.sin(i * 0.8) * s * 1.6, 0.3 + s * 0.4); });
        rCad.visible = rATPc.visible = passo === 4;
        mito.rotation.y = passo === 0 ? Math.sin(t * 0.3) * 0.25 : 0;
      },
    };
  },
});
