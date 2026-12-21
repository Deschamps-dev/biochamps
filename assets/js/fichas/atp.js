// Ficha interativa: estrutura do ATP, hidrólise, usos da energia e fosforilação (ciclo ATP–ADP)
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  adenina: { nome: "Adenina", curto: "Adenina", texto: "Base nitrogenada com dois anéis. É a mesma adenina do DNA e do RNA." },
  ribose: { nome: "Ribose", curto: "Ribose", texto: "Açúcar de cinco carbonos. Adenina + ribose formam a adenosina." },
  fosfato: { nome: "Grupos fosfato", curto: "Fosfatos", texto: "Três fosfatos em sequência. A ligação do último fosfato se quebra facilmente e libera energia." },
  pi: { nome: "Fosfato inorgânico (Pi)", texto: "O fosfato que se solta na hidrólise. Na fosforilação, ele volta a se ligar ao ADP." },
  agua: { nome: "Água", texto: "Participa da hidrólise do ATP: ATP + H₂O → ADP + Pi + energia." },
  glicose: { nome: "Glicose", texto: "Na respiração celular, a quebra da glicose libera a energia usada para recarregar o ADP em ATP." },
  energia: { nome: "Energia", texto: "A energia liberada é usada em contração muscular, transporte ativo, síntese de moléculas e muito mais." },
};

const PASSOS = [
  { titulo: "A molécula de ATP", texto: "Adenosina trifosfato: adenina, ribose e três fosfatos. Gire e toque nas partes.", cam: [0, 2, 10], olhar: [0.6, 0, 0] },
  { titulo: "1. Adenosina + 3 fosfatos", texto: "Adenina e ribose formam a adenosina. Com três fosfatos, temos o ATP; com dois, o ADP; com um, o AMP.", cam: [0, 2.5, 10], olhar: [0.6, 0.2, 0] },
  { titulo: "2. Hidrólise: a energia é liberada", texto: "Uma molécula de água quebra a ligação do último fosfato: ATP + H₂O → ADP + Pi + energia.", cam: [2.5, 2, 8.5], olhar: [2, 0, 0] },
  { titulo: "3. Para que serve a energia", texto: "A energia do ATP move os músculos, alimenta o transporte ativo (como a bomba de sódio e potássio) e permite a síntese de proteínas, DNA e outras moléculas.", cam: [1.5, 2.5, 12], olhar: [1.5, 0.5, 0] },
  { titulo: "4. Fosforilação: recarregando", texto: "Na respiração celular, a quebra da glicose libera energia, usada para ligar de novo o Pi ao ADP: ADP + Pi + energia → ATP.", cam: [2.5, 2, 9.5], olhar: [2, 0, 0] },
  { titulo: "5. O ciclo ATP–ADP", texto: "A célula gasta e recarrega ATP o tempo todo, como uma bateria recarregável. Por isso o ATP é chamado de moeda energética, e não de reserva.", cam: [0, 3, 11], olhar: [0.8, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["adenina", "ribose", "fosfato"],
  passos: PASSOS,
  rotuloComecar: "Usar a energia ›",
  distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const mAde = mat(CORES.roxo), mRib = mat(0xf2c94c), mF = mat(CORES.menta, { emissive: 0x0f3b2f }), mLig = mat(0xcfcfe0);
    const mol = new THREE.Group(); cena.add(mol);
    const anel = (lados, r, m, x, y, rot = 0) => { const a = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.28, lados), m); a.rotation.x = Math.PI / 2; a.rotation.y = rot; a.position.set(x, y, 0); return a; };
    mol.add(marcar(anel(6, 0.62, mAde, -3.2, 0.9), "adenina"), marcar(anel(5, 0.52, mAde, -2.25, 1.1, 0.3), "adenina"));
    mol.add(marcar(tubo([-2.1, 0.6, 0], [-1.6, 0.1, 0], 0.08, mLig), "ribose"));
    mol.add(marcar(anel(5, 0.62, mRib, -1.2, -0.2, Math.PI / 10), "ribose"));
    mol.add(marcar(tubo([-0.6, -0.2, 0], [0.1, -0.2, 0], 0.08, mLig), "fosfato"));
    const fos = [0.5, 1.6, 2.7].map((x) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), mF); s.position.set(x, -0.2, 0); mol.add(marcar(s, "fosfato")); return s; });
    const lig = [[0.9, 1.2], [2.0, 2.3]].map(([a, b]) => { const l = tubo([a, -0.2, 0], [b, -0.2, 0], 0.08, mat(CORES.laranja, { emissive: 0x3a1a00 })); mol.add(marcar(l, "fosfato")); return l; });
    const rP = fos.map((f) => { const r = rotulo("P", { cor: "#1C8D70", altura: 0.32 }); r.position.set(f.position.x, 0.5, 0); mol.add(r); return r; });
    const R = (t, cor, x, y, alt = 0.42) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, 0); cena.add(r); return r; };
    const rAdenosina = R("adenosina", "#3815E8", -2.4, 2.3), rFosf = R("3 fosfatos", "#1C8D70", 1.6, -1.2), rAdeR = R("adenina", "#3815E8", -3.2, -0.2, 0.34), rRibR = R("ribose", "#B8860B", -1.2, -1.2, 0.34);
    const rNome = R("ATP", "#3815E8", 1.6, 1.4, 0.6), rADP = R("ADP", "#3815E8", 0.6, 1.4, 0.6), rPi = R("Pi", "#1C8D70", 3.9, 0.7, 0.45);
    // água
    const agua = new THREE.Group(); cena.add(agua);
    agua.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), mat(0xe5484d)), "agua"));
    for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 9), mat(0xf4f4ff)); h.position.set(s * 0.26, -0.2, 0); agua.add(marcar(h, "agua")); }
    // energia: estrela que cresce
    const brilho = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), mat(0xffd84a, { emissive: 0xffb000, emissiveIntensity: 1, transparent: true, opacity: 0.85 }));
    cena.add(marcar(brilho, "energia"));
    const faiscas = Array.from({ length: 3 }, () => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(0xffd84a, { emissive: 0xffb000 })); cena.add(f); return f; });
    const usos = [["contração muscular", -2.6, 3.4], ["transporte ativo", 2.2, 3.6], ["síntese de moléculas", 5.6, 1.6]].map(([t, x, y]) => ({ r: R(t, "#E07A00", x, y, 0.42), x, y }));
    // glicose
    const glic = new THREE.Group(); cena.add(glic);
    const pedacos = [0, 1].map((i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.25, 6, 1, false, i * Math.PI, Math.PI), mat(0xff7eb6)); m.rotation.x = Math.PI / 2; glic.add(marcar(m, "glicose")); return m; });
    const rGlic = R("glicose (respiração)", "#D6457E", 5.2, -2.3, 0.38);
    glic.position.set(5.2, -1.4, 0);
    const rEq = R("ATP + H₂O → ADP + Pi + energia", "#141414", 1.2, -2.6, 0.42), rEq2 = R("ADP + Pi + energia → ATP", "#141414", 1.2, -2.6, 0.42);

    return {
      animar(dt, passo, t) {
        rAdenosina.visible = rFosf.visible = rAdeR.visible = rRibR.visible = passo === 1;
        let solto = 0;
        if (passo === 2 || passo === 3) solto = passo === 3 ? 1 : suave(limitar((t - 1.2) / 1));
        if (passo === 4) solto = 1 - suave(limitar((t - 1.6) / 1.2));
        if (passo === 5) { const c = (t % 5) / 5; solto = c < 0.5 ? suave(limitar(c / 0.2)) : 1 - suave(limitar((c - 0.5) / 0.2)); }
        fos[2].position.set(2.7 + solto * 1.2, -0.2 + solto * 0.6, 0);
        rP[2].position.set(fos[2].position.x, fos[2].position.y + 0.7, 0);
        lig[1].visible = solto < 0.15;
        rNome.visible = solto < 0.5 && passo !== 1;
        rADP.visible = solto >= 0.5;
        rPi.visible = solto >= 0.5;
        rPi.position.set(fos[2].position.x + 0.8, fos[2].position.y + 0.2, 0);
        // água chega na hidrólise
        agua.visible = passo === 2 && t < 1.5;
        agua.position.set(2.3, 2.2 - suave(limitar(t / 1.2)) * 1.8, 0.4);
        // brilho de energia
        let e = 0;
        if (passo === 2) e = limitar((t - 1.2) / 0.4) * (1 - limitar((t - 3) / 1));
        if (passo === 3) e = 0.6 + 0.2 * Math.sin(t * 5);
        if (passo === 5) { const c = (t % 5) / 5; e = c > 0.1 && c < 0.35 ? 1 : 0; }
        brilho.visible = e > 0.02;
        brilho.scale.setScalar(0.4 + e * 1.4);
        brilho.position.set(2.35, 0.1, 0.3);
        brilho.rotation.set(t, t * 1.3, 0);
        usos.forEach((u, i) => {
          u.r.visible = passo === 3;
          const f = faiscas[i]; f.visible = passo === 3;
          const s = (t * 0.6 + i / 3) % 1;
          f.position.set(2.35 + (u.x - 2.35) * s, 0.1 + (u.y - 0.5 - 0.1) * s, 0.3);
        });
        // glicose se quebra e "empurra" o fosfato de volta
        glic.visible = rGlic.visible = passo === 4 || passo === 5;
        const q = passo === 4 ? suave(limitar((t - 0.3) / 1)) : passo === 5 ? (((t % 5) / 5) > 0.5 ? 1 : 0) : 0;
        pedacos.forEach((p, i) => (p.position.x = (i ? -1 : 1) * q * 0.4));
        if (passo === 4 && t > 0.5 && t < 2.6) { brilho.visible = true; const s = limitar((t - 0.6) / 1.6); brilho.scale.setScalar(0.5); brilho.position.set(5.2 + (3.4 - 5.2) * s, -1.4 + 1.6 * s, 0.3); }
        rEq.visible = passo === 2;
        rEq2.visible = passo === 4;
        mol.rotation.y = passo === 0 ? Math.sin(t * 0.4) * 0.4 : 0;
      },
    };
  },
});
