// Ficha interativa: girafas segundo Lamarck e segundo Darwin
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  curta: { nome: "Girafa de pescoço curto", curto: "Pescoço curto", texto: "Alcança só as folhas baixas. Quando elas acabam, se alimenta menos e deixa menos filhotes." },
  longa: { nome: "Girafa de pescoço longo", curto: "Pescoço longo", texto: "Alcança as folhas altas. Para Darwin, ela já existia na população antes de faltar alimento." },
  alta: { nome: "Folhas altas", texto: "Alimento que só algumas girafas alcançam. É o ambiente agindo como seleção." },
  baixa: { nome: "Folhas baixas", texto: "Alimento disputado por todas. Na seca, acaba primeiro." },
};
const PASSOS = [
  { titulo: "Por que a girafa tem pescoço longo?", texto: "O mesmo resultado, duas explicações. Este é um exemplo didático para comparar as teorias. Toque nas girafas e nas folhas.", cam: [0, 3.2, 15], olhar: [0, 1.8, 0] },
  { titulo: "1. Lamarck: uso e desuso", texto: "Todas têm pescoço curto. Para alcançar as folhas altas, elas se esticam, e o pescoço cresce de tanto ser usado.", cam: [0, 2.6, 12.5], olhar: [0, 1.8, 0] },
  { titulo: "2. Lamarck: herança do adquirido", texto: "Os filhotes já nasceriam com o pescoço mais longo. Esta parte está errada: o que o corpo ganha pelo uso não muda os genes dos gametas.", cam: [0, 2.4, 12.5], olhar: [0, 1.7, 0] },
  { titulo: "3. Darwin: a variação já existe", texto: "Na população há pescoços de vários tamanhos, antes de qualquer seca. Ninguém precisou se esticar.", cam: [0, 2.6, 13], olhar: [0, 1.8, 0] },
  { titulo: "4. Darwin: a seleção", texto: "As folhas baixas acabam. As de pescoço mais longo se alimentam melhor e sobrevivem mais. As outras deixam poucos ou nenhum filhote.", cam: [0, 2.6, 13], olhar: [0, 1.8, 0] },
  { titulo: "5. Darwin: os descendentes", texto: "Os filhotes herdam a característica dos pais. Com as gerações, o pescoço longo fica comum. Quem mudou foi a população.", cam: [0, 2.8, 13], olhar: [0, 1.8, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["curta", "longa", "alta", "baixa"],
  passos: PASSOS,
  rotuloComecar: "Começar por Lamarck ›",
  distMin: 3, distMax: 34,
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z = 0, alt = 0.42) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const PELE = 0xf0c778, MANCHA = 0xa8622a;
    const chao = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 0.1, 64), mat(0xd8e4a0)); chao.scale.z = 0.42; chao.position.y = -0.05; cena.add(chao);

    // girafa: o pescoço é um cilindro com base fixa; a cabeça acompanha a ponta
    function girafa(chave) {
      const g = new THREE.Group(), pele = mat(PELE), man = mat(MANCHA);
      const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.6, 10, 20), pele); corpo.rotation.z = Math.PI / 2 + 0.18; corpo.position.y = 1.35; g.add(corpo);
      [[-0.38, 0.17], [-0.38, -0.17], [0.38, 0.17], [0.38, -0.17]].forEach(([x, z]) => { g.add(tubo([x, 1.25, z], [x, 0.1, z], 0.075, pele)); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.12, 12), man); c.position.set(x, 0.06, z); g.add(c); });
      for (let i = 0; i < 16; i++) { const a = i * 2.4, m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), man); m.scale.set(1, 1, 0.45); const x = -0.5 + (i / 15) * 1.0, s = i % 2 ? 1 : -1; m.position.set(x, 1.35 + x * 0.18 + Math.sin(a) * 0.18, s * 0.3); g.add(m); }
      g.add(tubo([-0.62, 1.35, 0], [-0.75, 0.85, 0], 0.025, man));
      const piv = new THREE.Group(); piv.position.set(0.48, 1.5, 0); piv.rotation.z = -0.32; g.add(piv);
      const pesc = new THREE.Group(); piv.add(pesc);
      const pc = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 1, 16), pele); pc.position.y = 0.5; pesc.add(pc);
      for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), man); m.scale.set(1, 0.9, 0.5); m.position.set(((i % 3) - 1) * 0.06, 0.12 + i * 0.11, (i % 2 ? 1 : -1) * (0.17 - i * 0.008)); pesc.add(m); }
      const cab = new THREE.Group(); piv.add(cab);
      const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), pele); c1.scale.set(1.2, 0.95, 0.85); cab.add(c1);
      const c2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.2, 8, 14), pele); c2.rotation.z = Math.PI / 2 - 0.15; c2.position.set(0.25, -0.04, 0); cab.add(c2);
      [-1, 1].forEach((s) => { cab.add(tubo([-0.05, 0.12, s * 0.07], [-0.07, 0.32, s * 0.08], 0.022, pele)); const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), man); b.position.set(-0.07, 0.33, s * 0.08); cab.add(b); const o = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), mat(0x141414)); o.position.set(0.1, 0.06, s * 0.135); cab.add(o); const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), pele); e.scale.set(0.6, 0.4, 1.5); e.position.set(-0.12, 0.1, s * 0.18); cab.add(e); });
      marcar(g, chave); cena.add(g);
      const pescoco = (L) => { pesc.scale.y = L; cab.position.y = L; cab.rotation.z = 0.32; };
      pescoco(1);
      return { g, piv, cab, pescoco };
    }
    // acácia
    const arv = new THREE.Group(); arv.position.set(5.2, 0, -0.6); cena.add(arv);
    arv.add(tubo([0, 0, 0], [0, 3.2, 0], 0.16, mat(0x8a5a2a)), tubo([0, 2.4, 0], [-0.9, 3.7, 0], 0.09, mat(0x8a5a2a)), tubo([0, 2.5, 0], [0.9, 3.7, 0], 0.09, mat(0x8a5a2a)));
    const tufo = (x, y, z, r, chave, cor) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat(cor, { flatShading: true })); m.scale.y = 0.6; m.position.set(x, y, z); arv.add(marcar(m, chave)); return m; };
    for (let i = 0; i < 11; i++) tufo(Math.cos(i * 2.4) * (0.4 + i * 0.13), 3.85 + (i % 3) * 0.12, Math.sin(i * 2.4) * (0.3 + i * 0.08), 0.5, "alta", 0x2f8f4e);
    const baixas = Array.from({ length: 6 }, (_, i) => tufo(-0.9 + (i % 3) * 0.75, 1.75 + Math.floor(i / 3) * 0.35, 0.5 * ((i % 2) * 2 - 1), 0.32, "baixa", 0x7fc46a));

    const XS = [-5.2, -3.1, -1.0, 1.1, 3.1];
    const VAR = [0.75, 1.5, 0.95, 2.15, 1.85];           // variação da população de Darwin
    const pop = VAR.map((v) => girafa(v > 1.4 ? "longa" : "curta"));
    const filh = Array.from({ length: 5 }, () => girafa("longa"));
    const rL = R("Lamarck", "#E07A00", -5.6, 4.6, 0, 0.55), rD = R("Darwin", "#1C8D70", -5.6, 4.6, 0, 0.55);
    const rE = R("herança do adquirido: errado", "#D8283A", 0, 4.9, 0, 0.45), rV = R("variação", "#1C8D70", -1, 4.6), rS = R("seleção", "#1C8D70", -1, 4.6), rP = R("a população mudou", "#1C8D70", -0.5, 4.8);

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        const lam = passo === 1 || passo === 2, cres = passo === 1 ? suave(limitar((T - 0.8) / 3.6)) : 1;
        const sel = passo === 4 ? suave(limitar((T - 1.4) / 2.4)) : passo === 5 ? 1 : 0;
        pop.forEach((G, i) => {
          const curta = VAR[i] < 1.4;
          G.pescoco(lam ? 0.8 + cres * 0.85 + (passo === 1 ? Math.sin(T * 4 + i) * 0.05 * (1 - cres) : 0) : VAR[i]);
          let esc = 1, x = XS[i];
          if (passo === 5) { esc = curta ? 0 : 1; x = [0, -3.6, 0, 2.9, -0.4][i]; }
          if (passo === 4 && curta) esc = 1 - sel;
          if (passo === 2) { esc = i % 2 ? 0 : 1; x = [-4.4, 0, -1.0, 0, 2.4][i]; }
          G.g.visible = esc > 0.03; G.g.scale.setScalar(Math.max(0.01, esc)); G.g.position.set(x, 0, 0);
          G.piv.rotation.z = -0.32 + Math.sin(T * 1.4 + i * 1.7) * 0.06;
          G.cab.rotation.z = 0.32 + Math.sin(T * 2 + i) * 0.08;
        });
        filh.forEach((G, i) => {
          const m = passo === 2 || passo === 5, n = passo === 2 ? 3 : 5; G.g.visible = m && i < n && T > 0.8;
          const e = 0.55 * suave(limitar((T - 0.8 - i * 0.35) / 1));
          G.g.scale.setScalar(Math.max(0.01, e));
          G.pescoco(passo === 2 ? 1.65 : [2.1, 1.7, 1.95, 1.35, 2.2][i]);
          G.g.position.set(passo === 2 ? [-3, 0.4, 3.7][i] : [-5.4, -2.2, 0.9, 1.7, 4.0][i], 0, 1.1 + (i % 2) * 0.3);
          G.piv.rotation.z = -0.32 + Math.sin(T * 2 + i) * 0.08;
        });
        const some = passo === 4 ? suave(limitar(T / 1.3)) : passo === 5 ? 1 : lam ? 1 : 0;
        baixas.forEach((m) => { m.visible = some < 0.97; m.scale.set(1 - some, 0.6 * (1 - some), 1 - some); });
        rL.visible = lam; rD.visible = passo >= 3; rE.visible = passo === 2 && T > 1.5; rV.visible = passo === 3; rS.visible = passo === 4; rP.visible = passo === 5 && T > 2;
      },
    };
  },
});
