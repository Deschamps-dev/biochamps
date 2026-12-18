// Ficha interativa: um prato variado e as vitaminas que cada alimento oferece
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  cenoura: { nome: "Cenoura", texto: "Rica em betacaroteno, que o corpo transforma em vitamina A (visão, pele e mucosas)." },
  laranja: { nome: "Laranja e outras frutas cítricas", texto: "Fonte de vitamina C. A falta de vitamina C causa o escorbuto (gengivas que sangram, má cicatrização)." },
  folhas: { nome: "Folhas verdes", texto: "Fornecem vitamina K (coagulação do sangue), ácido fólico (B9) e vitamina E." },
  ovo: { nome: "Ovo", texto: "Tem vitaminas A, D e várias do complexo B, como a B12." },
  peixe: { nome: "Peixe", texto: "Fonte de vitamina D e de vitamina B12." },
  feijao: { nome: "Feijão", texto: "Fornece vitaminas do complexo B, como a tiamina (B1) e o ácido fólico (B9)." },
  sol: { nome: "Luz do sol", texto: "A radiação ultravioleta do sol ativa na pele a produção de vitamina D, que ajuda a fixar cálcio nos ossos." },
  pele: { nome: "Pele", texto: "Na pele, um derivado do colesterol é transformado em vitamina D com a ajuda da luz do sol." },
};

const PASSOS = [
  { titulo: "Vitaminas no prato", texto: "Um prato variado. Gire, aproxime e toque nos alimentos para ver as vitaminas de cada um.", cam: [0, 7, 9], olhar: [0, 0, 0] },
  { titulo: "1. Lipossolúveis: A, D, E e K", texto: "Dissolvem-se em gordura e podem ser armazenadas no fígado e no tecido adiposo. Por isso o excesso, em geral por suplementos, pode intoxicar.", cam: [0, 7, 9], olhar: [0, 0.5, 0] },
  { titulo: "2. Hidrossolúveis: C e complexo B", texto: "Dissolvem-se em água e o excesso sai pela urina. Precisam vir da alimentação com frequência. Parte delas se perde quando o alimento é fervido por muito tempo.", cam: [0, 7, 9], olhar: [0, 0.5, 0] },
  { titulo: "3. Vitamina D e o sol", texto: "A vitamina D também é produzida na pele exposta ao sol. Ela ajuda o intestino a absorver cálcio. Sua falta causa raquitismo nas crianças.", cam: [0, 1, 12], olhar: [0, 6.5, 0] },
  { titulo: "4. Prato variado", texto: "Nenhum alimento sozinho tem todas as vitaminas. Uma alimentação variada, baseada em alimentos in natura, garante as vitaminas de que o corpo precisa.", cam: [5, 6, 7], olhar: [0, 0, 0] },
];

// alimento → vitaminas mostradas nos passos 1 (lipo) e 2 (hidro)
const VIT = {
  cenoura: { lipo: "A", hidro: "" },
  laranja: { lipo: "", hidro: "C" },
  folhas: { lipo: "K · E", hidro: "B9" },
  ovo: { lipo: "A · D", hidro: "B12" },
  peixe: { lipo: "D", hidro: "B12" },
  feijao: { lipo: "", hidro: "B1 · B9" },
};

iniciarFicha({
  partes: PARTES,
  chips: ["cenoura", "laranja", "folhas", "sol"],
  passos: PASSOS,
  rotuloComecar: "Ver vitaminas ›",
  distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    // ---- prato ----
    const prato = new THREE.Group();
    cena.add(prato);
    const loucaMat = mat(0xf4f4ff);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.0, 0.3, 64), loucaMat);
    base.position.y = -0.15;
    prato.add(base);
    const aba = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.14, 12, 64), loucaMat);
    aba.rotation.x = Math.PI / 2; aba.position.y = 0.05;
    prato.add(aba);

    const alimentos = {};
    function grupo(nome, x, z) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      prato.add(g);
      alimentos[nome] = g;
      return g;
    }
    // cenoura: cone laranja com folhinhas
    {
      const g = grupo("cenoura", -1.9, -0.9);
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.0, 20), mat(0xf07c1a));
      c.rotation.z = Math.PI / 2; c.position.y = 0.32;
      g.add(marcar(c, "cenoura"));
      const verde = mat(0x2f9e44);
      for (const a of [-0.4, 0, 0.4]) {
        const f = tubo([-1, 0.32, 0], [-1.6, 0.32 + Math.cos(a) * 0.4, Math.sin(a) * 0.5], 0.05, verde);
        g.add(marcar(f, "cenoura"));
      }
    }
    // laranja: esfera com meia laranja
    {
      const g = grupo("laranja", 1.7, -1.4);
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 20), mat(0xff9f1a));
      l.position.y = 0.62;
      g.add(marcar(l, "laranja"));
      const meia = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.18, 28), mat(0xffc04d));
      meia.position.set(0.95, 0.12, 0.5);
      g.add(marcar(meia, "laranja"));
    }
    // folhas verdes: elipsoides achatados
    {
      const g = grupo("folhas", -0.2, -1.9);
      const m = mat(0x37b24d);
      [[0, 0, 0.3], [0.6, 0.15, -0.5], [-0.6, 0.1, -0.4], [0.2, 0.25, 0.9]].forEach(([x, y, r]) => {
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 12), m);
        f.scale.set(1.3, 0.18, 0.7); f.rotation.y = r; f.position.set(x, 0.12 + y, 0);
        g.add(marcar(f, "folhas"));
      });
    }
    // ovo cozido cortado
    {
      const g = grupo("ovo", 0.4, 1.6);
      const clara = mat(0xffffff), gema = mat(0xffc61a);
      for (const s of [-1, 1]) {
        const c = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), clara);
        c.scale.set(1, 0.6, 1.35); c.position.set(s * 0.6, 0.02, 0); c.rotation.x = 0;
        g.add(marcar(c, "ovo"));
        const y = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 12), gema);
        y.scale.set(1, 0.35, 1); y.position.set(s * 0.6, 0.3, 0);
        g.add(marcar(y, "ovo"));
      }
    }
    // peixe: corpo elipsoide + cauda
    {
      const g = grupo("peixe", 2.0, 0.6);
      const m = mat(0x9bb0c8);
      const corpo = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), m);
      corpo.scale.set(1.8, 0.55, 0.8); corpo.position.y = 0.3;
      g.add(marcar(corpo, "peixe"));
      const cauda = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.6, 3), m);
      cauda.rotation.z = -Math.PI / 2; cauda.position.set(1.1, 0.3, 0); cauda.scale.set(1, 1, 0.3);
      g.add(marcar(cauda, "peixe"));
    }
    // feijão: grãos marrons
    {
      const g = grupo("feijao", -1.6, 1.2);
      const m = mat(0x6b3a1f);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4, r = 0.18 * Math.sqrt(i);
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), m);
        b.scale.set(1.4, 0.8, 0.9);
        b.position.set(Math.cos(a) * r, 0.1 + (i % 3) * 0.06, Math.sin(a) * r);
        b.rotation.y = a;
        g.add(marcar(b, "feijao"));
      }
    }

    // rótulos de vitaminas sobre cada alimento
    const rotLipo = {}, rotHidro = {};
    for (const [nome, v] of Object.entries(VIT)) {
      const g = alimentos[nome];
      if (v.lipo) { const r = rotulo(v.lipo, { cor: "#E07A00", altura: 0.5 }); r.position.set(0, 1.7, 0); g.add(r); rotLipo[nome] = r; }
      if (v.hidro) { const r = rotulo(v.hidro, { cor: "#1C8D70", altura: 0.5 }); r.position.set(0, 1.7, 0); g.add(r); rotHidro[nome] = r; }
    }
    const titLipo = rotulo("lipossolúveis", { cor: "#E07A00", altura: 0.55 }); titLipo.position.set(0, 3.6, -2.5); cena.add(titLipo);
    const titHidro = rotulo("hidrossolúveis", { cor: "#1C8D70", altura: 0.55 }); titHidro.position.set(0, 3.6, -2.5); cena.add(titHidro);

    // ---- sol e pele (y ≈ 6.5) ----
    const solG = new THREE.Group();
    solG.position.y = 6.5;
    cena.add(solG);
    const sol = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 20), mat(0xffd43b, { emissive: 0xffa500 }));
    sol.position.set(-4, 2.5, 0);
    solG.add(marcar(sol, "sol"));
    const pele = new THREE.Group();
    pele.position.set(2, -1.5, 0);
    solG.add(pele);
    const camadas = [[0xf2c6a0, 0.35, 0.3], [0xe8a98a, 0.6, -0.2], [0xf7e3b5, 0.7, -0.85]];
    camadas.forEach(([c, h, y]) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(5, h, 2.5), mat(c));
      b.position.y = y;
      pele.add(marcar(b, "pele"));
    });
    const raios = [];
    const matRaio = mat(0xffd43b, { emissive: 0xffa500 });
    for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8), matRaio); solG.add(r); raios.push(r); }
    const rotD = rotulo("vitamina D", { cor: "#E07A00", altura: 0.5 }); rotD.position.set(2, 0.3, 0); solG.add(rotD);
    const rotUV = rotulo("UV", { cor: "#8A5CF6", altura: 0.45 }); rotUV.position.set(-1.5, 2.8, 0); solG.add(rotUV);
    const rotOsso = rotulo("+ cálcio nos ossos", { cor: "#3815E8", altura: 0.4 }); rotOsso.position.set(2, -3.3, 0); solG.add(rotOsso);

    return {
      animar(dt, passo, t, k) {
        prato.visible = passo !== 3;
        solG.visible = passo === 3;
        titLipo.visible = passo === 1;
        titHidro.visible = passo === 2;
        const ap = suave(limitar(t / 0.8));
        for (const nome of Object.keys(VIT)) {
          const lip = rotLipo[nome], hid = rotHidro[nome];
          if (lip) { lip.visible = passo === 1 || passo === 4; lip.position.set(passo === 4 && hid ? -0.45 : 0, 1.7, 0); }
          if (hid) { hid.visible = passo === 2 || passo === 4; hid.position.set(passo === 4 && lip ? 0.5 : 0, passo === 4 && lip ? 2.35 : 1.7, 0); }
          const ativo = (passo === 1 && lip) || (passo === 2 && hid) || passo === 4;
          const s = ativo && passo !== 4 ? 1 + 0.12 * ap * (0.6 + 0.4 * Math.sin(t * 3)) : 1;
          const g = alimentos[nome];
          g.scale.setScalar(s);
          g.position.y += (((passo === 1 || passo === 2) && !ativo ? -0.25 : 0) - g.position.y) * k;
        }
        if (passo === 4) prato.rotation.y += dt * 0.25;
        else if (passo === 0) prato.rotation.y = 0;
        if (passo === 3) {
          raios.forEach((r, i) => {
            const f = (t * 0.7 + i * 0.25) % 1;
            const ini = new THREE.Vector3(-3.2, 1.8, (i - 1.5) * 0.5), fim = new THREE.Vector3(1.2 + i * 0.6, -1.2, (i - 1.5) * 0.5);
            r.position.lerpVectors(ini, fim, f);
            r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fim.clone().sub(ini).normalize());
          });
          rotD.visible = t > 1.5;
          rotOsso.visible = t > 2.5;
        }
      },
    };
  },
});
