// Ficha interativa: a molécula de água, as ligações de hidrogênio e a dissolução do sal
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  oxigenio: { nome: "Oxigênio (δ−)", curto: "Oxigênio", texto: "Atrai mais os elétrons da ligação e fica com carga parcial negativa." },
  hidrogenio: { nome: "Hidrogênio (δ+)", curto: "Hidrogênios", texto: "Ficam com carga parcial positiva. A molécula tem forma de V, com ângulo de cerca de 104,5°." },
  ponte: { nome: "Ligação de hidrogênio", curto: "Ligações de H", texto: "Atração entre o hidrogênio (δ+) de uma molécula e o oxigênio (δ−) de outra. Explica a coesão e o alto calor específico da água." },
  sodio: { nome: "Íon sódio (Na⁺)", texto: "Positivo: atrai o lado do oxigênio (δ−) das moléculas de água." },
  cloreto: { nome: "Íon cloreto (Cl⁻)", texto: "Negativo: atrai o lado dos hidrogênios (δ+) das moléculas de água." },
};

const ANG = (104.5 / 2) * (Math.PI / 180);

const PASSOS = [
  { titulo: "A água em 3D", texto: "Uma molécula de água no centro, cercada por vizinhas. Gire, aproxime e toque nas partes.", cam: [0, 2, 11], olhar: [0, 0, 0] },
  { titulo: "1. Uma molécula polar", texto: "Dois hidrogênios ligados a um oxigênio, em forma de V. O oxigênio puxa os elétrons e fica δ−; os hidrogênios ficam δ+.", cam: [0, 0.5, 4.5], olhar: [0, 0, 0] },
  { titulo: "2. Ligações de hidrogênio", texto: "O hidrogênio de uma molécula é atraído pelo oxigênio da vizinha. Essas ligações se desfazem e se refazem o tempo todo e mantêm a água unida (coesão).", cam: [0, 4, 9], olhar: [0, 0, 0] },
  { titulo: "3. Calor e evaporação", texto: "Aquecer a água agita as moléculas, mas é preciso muito calor para isso: o calor específico da água é alto. Para evaporar, uma molécula precisa romper suas ligações e leva calor embora. É assim que o suor resfria a pele.", cam: [0, 3, 10], olhar: [0, 1, 0] },
  { titulo: "4. O sal se dissolve", texto: "No sal, Na⁺ e Cl⁻ estão unidos. Na água, o oxigênio (δ−) se volta para o Na⁺ e os hidrogênios (δ+) se voltam para o Cl⁻. Cada íon fica cercado de água: o sal se dissolveu.", cam: [0, 3, 12], olhar: [0, -6, 0] },
  { titulo: "5. Por que o óleo não dissolve", texto: "Substâncias polares e íons são hidrofílicos: a água os envolve. Óleos e gorduras são apolares (hidrofóbicos): não são atraídos pela água e ficam separados dela.", cam: [0, 6, 16], olhar: [0, -3, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["oxigenio", "hidrogenio", "ponte"],
  passos: PASSOS,
  rotuloComecar: "Ver a água ›",
  distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const matO = mat(CORES.roxo), matH = mat(0xf4f4ff), matPonte = mat(CORES.menta, { emissive: 0x1f6b55, transparent: true, opacity: 0.85 });
    const UP = new THREE.Vector3(0, 1, 0);

    // molécula com o oxigênio na origem e os hidrogênios para baixo (−y); o lado do O aponta para +y
    function agua(escala = 1) {
      const g = new THREE.Group();
      g.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), matO), "oxigenio"));
      for (const s of [-1, 1]) {
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 14), matH);
        h.position.set(Math.sin(ANG) * 0.55 * s, -Math.cos(ANG) * 0.55, 0);
        g.add(marcar(h, "hidrogenio"));
      }
      g.scale.setScalar(escala);
      return g;
    }
    // vira a molécula para o lado do O apontar na direção d
    const apontar = (g, d) => g.quaternion.setFromUnitVectors(UP, d.clone().normalize());

    // ---- água pura: central + 6 vizinhas, cada uma com um H apontando para o O central ou o O delas para um H central ----
    const pura = new THREE.Group();
    cena.add(pura);
    const centro = agua();
    pura.add(centro);
    const vizinhas = [];
    const pontes = [];
    const hCentral = [new THREE.Vector3(-Math.sin(ANG) * 0.55, -Math.cos(ANG) * 0.55, 0), new THREE.Vector3(Math.sin(ANG) * 0.55, -Math.cos(ANG) * 0.55, 0)];
    const dirs = [[0, 1, 0.3], [-1, -0.2, 0.6], [1, -0.2, 0.6], [-0.6, 0.6, -0.9], [0.6, 0.6, -0.9], [0, -1.2, -0.8]];
    dirs.forEach((d, i) => {
      const v = new THREE.Vector3(...d).normalize();
      const pos = v.clone().multiplyScalar(2.3);
      const m = agua();
      m.position.copy(pos);
      // vizinhas 1 e 2 recebem os H do centro (O voltado para o centro); as outras doam um H ao O central
      if (i === 1 || i === 2) {
        const alvoH = hCentral[i - 1];
        m.position.copy(alvoH.clone().add(alvoH.clone().normalize().multiplyScalar(1.6)));
        apontar(m, alvoH.clone().sub(m.position));
        pontes.push([alvoH.clone(), m.position.clone().add(alvoH.clone().sub(m.position).normalize().multiplyScalar(0.42))]);
      } else {
        apontar(m, pos.clone());
        pontes.push([new THREE.Vector3(0, 0, 0).add(pos.clone().normalize().multiplyScalar(0.42)), pos.clone().sub(pos.clone().normalize().multiplyScalar(0.8))]);
      }
      pura.add(m);
      vizinhas.push({ m, base: m.position.clone(), fase: i * 1.3 });
    });
    const grupoPontes = new THREE.Group();
    pontes.forEach(([a, b]) => {
      const n = 4;
      for (let k = 0; k < n; k++) {
        const p0 = a.clone().lerp(b, k / n + 0.04), p1 = a.clone().lerp(b, (k + 0.55) / n);
        grupoPontes.add(marcar(tubo(p0.toArray(), p1.toArray(), 0.05, matPonte), "ponte"));
      }
    });
    pura.add(grupoPontes);

    const rotDm = rotulo("δ−", { cor: "#3815E8", altura: 0.42 }); rotDm.position.set(0, 0.95, 0.2); cena.add(rotDm);
    const rotDp1 = rotulo("δ+", { cor: "#1C8D70", altura: 0.36 }); rotDp1.position.set(-0.75, -0.95, 0.2); cena.add(rotDp1);
    const rotDp2 = rotulo("δ+", { cor: "#1C8D70", altura: 0.36 }); rotDp2.position.set(0.75, -0.95, 0.2); cena.add(rotDp2);
    const rotAng = rotulo("104,5°", { cor: "#141414", altura: 0.3 }); rotAng.position.set(0, -1.5, 0.2); cena.add(rotAng);

    // molécula que evapora (passo 3)
    const fugitiva = vizinhas[0];
    const rotVapor = rotulo("vapor leva calor", { cor: "#E07A00", altura: 0.36 }); cena.add(rotVapor);

    // ---- solução de sal ----
    const sal = new THREE.Group();
    sal.position.set(0, -6.5, 0);
    cena.add(sal);
    const na = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 18), mat(0xb46cff));
    const cl = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), mat(CORES.verde));
    sal.add(marcar(na, "sodio"), marcar(cl, "cloreto"));
    const rotNa = rotulo("Na⁺", { cor: "#7A2CFF", altura: 0.4 }); sal.add(rotNa);
    const rotCl = rotulo("Cl⁻", { cor: "#1C8D70", altura: 0.4 }); sal.add(rotCl);
    const cascas = [];
    for (const [ion, sinal] of [[na, 1], [cl, -1]]) {
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const d = new THREE.Vector3(Math.cos(a), Math.sin(a) * 0.8, Math.sin(a * 2) * 0.35).normalize();
        const m = agua(0.85);
        // Na⁺: oxigênio para o íon (−d); Cl⁻: hidrogênios para o íon (+d)
        apontar(m, sinal > 0 ? d.clone().negate() : d.clone());
        sal.add(m);
        cascas.push({ m, ion, d, r: sinal > 0 ? 1.15 : 1.55 });
      }
    }
    // gota de óleo (passo 5)
    const oleo = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 24), mat(0xf2c94c, { transparent: true, opacity: 0.85 }));
    oleo.position.set(0, -2.5, -3);
    cena.add(oleo);
    const rotOleo = rotulo("óleo (apolar)", { cor: "#B8860B", altura: 0.42 }); rotOleo.position.set(0, -0.9, -3); cena.add(rotOleo);

    return {
      animar(dt, passo, t, k) {
        rotDm.visible = rotDp1.visible = rotDp2.visible = rotAng.visible = passo === 1;
        grupoPontes.visible = passo !== 1;
        grupoPontes.children.forEach((c) => (c.material.opacity = passo === 2 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 3)) : 0.85));
        // agitação térmica
        const agita = passo === 3 ? 0.12 : 0.03;
        vizinhas.forEach((v, i) => {
          const off = new THREE.Vector3(Math.sin(t * 7 + v.fase), Math.cos(t * 6 + v.fase), Math.sin(t * 5 + i)).multiplyScalar(agita);
          let alvo = v.base.clone().add(off);
          if (v === fugitiva && passo === 3) alvo.add(new THREE.Vector3(0, suave(limitar((t - 1) / 2.5)) * 4, 0));
          v.m.position.lerp(alvo, k);
        });
        if (passo === 3) grupoPontes.children.slice(0, 4).forEach((c) => (c.visible = t < 1.2));
        else grupoPontes.children.forEach((c) => (c.visible = true));
        rotVapor.visible = passo === 3 && t > 2;
        rotVapor.position.copy(fugitiva.m.position).add(new THREE.Vector3(0, 1, 0));
        // sal: íons juntos (cristal) que se afastam e recebem a casca de água
        const s = passo >= 4 ? suave(limitar(t / 2.5)) : 0;
        const sep = passo === 5 ? 1 : s;
        sal.visible = passo >= 4;
        na.position.set(-0.5 - sep * 2.2, 0, 0);
        cl.position.set(0.5 + sep * 2.2, 0, 0);
        rotNa.position.copy(na.position).add(new THREE.Vector3(0, 1.0 + sep * 0.9, 0));
        rotCl.position.copy(cl.position).add(new THREE.Vector3(0, 1.2 + sep * 0.9, 0));
        cascas.forEach((c, i) => {
          const chegada = passo === 5 ? 1 : suave(limitar((s * 2.5 - 0.6 - (i % 6) * 0.12) / 1.2));
          const perto = c.ion.position.clone().add(c.d.clone().multiplyScalar(c.r));
          const longe = c.ion.position.clone().add(c.d.clone().multiplyScalar(c.r + 3)).add(new THREE.Vector3(0, 0, 2));
          c.m.position.copy(longe.lerp(perto, chegada));
          c.m.visible = chegada > 0.02;
        });
        oleo.visible = rotOleo.visible = passo === 5;
        pura.position.y += ((passo >= 4 ? 1.5 : 0) - pura.position.y) * k;
      },
    };
  },
});
