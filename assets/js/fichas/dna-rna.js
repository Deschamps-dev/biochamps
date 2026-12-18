// Ficha interativa: nucleotídeo, pareamento de bases, duplicação semiconservativa do DNA e o RNA
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const BASE = { A: 0xe07a00, T: 0x3effb6, C: 0x8a5cf6, G: 0xf2c94c, U: 0xff6b9d };
const PAR = { A: "T", T: "A", C: "G", G: "C" };
const SEQ = "ATGCGTACCTAGGCAT";
const RNA = "AUGCGUACCUAG";

const PARTES = {
  helice: { nome: "Dupla-hélice de DNA", curto: "DNA", texto: "Duas fitas de nucleotídeos enroladas uma na outra, unidas pelas bases nitrogenadas." },
  bases: { nome: "Bases nitrogenadas", curto: "Bases", texto: "A (laranja), T (menta), C (lilás) e G (amarelo). No DNA, A pareia com T e C pareia com G." },
  fosfato: { nome: "Fosfato", texto: "Grupo fosfato: liga um nucleotídeo ao seguinte e forma o esqueleto da fita." },
  acucar: { nome: "Pentose", texto: "Açúcar de cinco carbonos: desoxirribose no DNA e ribose no RNA." },
  base: { nome: "Base nitrogenada", texto: "Púricas (A e G, anel duplo) ou pirimídicas (C, T e U, anel simples)." },
  nova: { nome: "Fita nova", texto: "Fita montada na duplicação, usando a fita antiga como molde. Cada DNA novo tem uma fita antiga e uma nova." },
  rna: { nome: "RNA", curto: "RNA", texto: "Fita simples, com ribose e uracila (U) no lugar da timina." },
};

const N = SEQ.length, PY = 0.42, GIRO = 0.6, RAIO = 1.1;
const y0 = (-(N - 1) * PY) / 2;
const SEP = 4.2; // distância entre as duas moléculas-filhas

const PASSOS = [
  { titulo: "Ácidos nucleicos em 3D", texto: "Uma molécula de DNA. Gire, aproxime e toque nas partes.", cam: [0, 1, 10], olhar: [0, 0, 0] },
  { titulo: "1. O nucleotídeo", texto: "A unidade dos ácidos nucleicos é o nucleotídeo: um fosfato, uma pentose e uma base nitrogenada. Fosfato e açúcar se alternam no esqueleto de cada fita.", cam: [-3, 1, 8], olhar: [-3.5, 0, 0] },
  { titulo: "2. Pareamento das bases", texto: "As fitas se unem por pontes de hidrogênio entre as bases: A com T (duas pontes) e C com G (três pontes). Por isso as fitas são complementares.", cam: [2.5, y0 + 1.6, 6], olhar: [0.8, y0 + 1.0, 0] },
  { titulo: "3. Duplicação semiconservativa", texto: "Na duplicação, as fitas se separam e cada uma serve de molde para uma fita nova (menta). Cada DNA formado tem uma fita antiga e uma nova.", cam: [SEP / 2, 1, 13], olhar: [SEP / 2, 0, 0] },
  { titulo: "4. O RNA", texto: "O RNA tem uma fita só, o açúcar é a ribose e a base uracila (U, rosa) aparece no lugar da timina. É ele que leva a informação do DNA para a produção de proteínas.", cam: [0, 1, 10], olhar: [0, 0, 0] },
  { titulo: "5. DNA × RNA", texto: "DNA: dupla-hélice, desoxirribose, bases A, T, C e G. RNA: fita simples, ribose, bases A, U, C e G.", cam: [-2.2, 1, 12], olhar: [-2.2, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["helice", "bases", "rna"],
  passos: PASSOS,
  rotuloComecar: "Explorar ›",
  distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const mRoxo = mat(CORES.roxo), mRoxo2 = mat(CORES.roxoEsc), mNova = mat(CORES.verde, { emissive: 0x0f3b2f });
    const mBase = Object.fromEntries(Object.entries(BASE).map(([b, c]) => [b, mat(c)]));
    const pos = (i, lado) => {
      const a = i * GIRO + (lado ? Math.PI : 0);
      return [Math.cos(a) * RAIO, y0 + i * PY, Math.sin(a) * RAIO];
    };
    const meio = (i) => [0, y0 + i * PY, 0];

    // uma fita com suas meias-bases; lado 0 lê SEQ, lado 1 lê o complemento
    function fita(lado, mEsq, parteEsq = "helice") {
      const g = new THREE.Group();
      for (let i = 0; i < N; i++) {
        const p = pos(i, lado);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), mEsq);
        e.position.set(...p);
        g.add(marcar(e, parteEsq));
        if (i < N - 1) g.add(marcar(tubo(p, pos(i + 1, lado), 0.06, mEsq), parteEsq));
        const b = lado ? PAR[SEQ[i]] : SEQ[i];
        g.add(marcar(tubo(p, meio(i), 0.09, mBase[b]), "bases"));
      }
      return g;
    }

    // ---- DNA original ----
    const fitaA = fita(0, mRoxo), fitaB = fita(1, mRoxo2);
    cena.add(fitaA, fitaB);
    // fitas novas para a duplicação
    const novaB = fita(1, mNova, "nova"); // pareia com fitaA (fica na origem)
    const novaA = fita(0, mNova, "nova"); // pareia com fitaB (vai para x = SEP)
    cena.add(novaB, novaA);
    const rotAntiga = rotulo("fita antiga", { cor: "#3815E8", altura: 0.36 });
    const rotNova = rotulo("fita nova", { cor: "#1C8D70", altura: 0.36 });
    cena.add(rotAntiga, rotNova);

    // rótulos de pareamento
    const rotAT = rotulo("A = T  (2 pontes)", { cor: "#E07A00", altura: 0.34 });
    const rotCG = rotulo("C ≡ G  (3 pontes)", { cor: "#8A5CF6", altura: 0.34 });
    rotAT.position.set(2.6, y0 - 0.1, 0); rotCG.position.set(2.6, y0 + 3 * PY, 0);
    cena.add(rotAT, rotCG);
    // pontes de H (traços) nos pares 0 (A–T) e 3 (C–G), visíveis no passo 2
    const pontes = new THREE.Group();
    cena.add(pontes);
    const mPonte = mat(0xffffff, { emissive: 0x888888 });
    for (const [i, n] of [[0, 2], [3, 3]]) {
      for (let k = 0; k < n; k++) {
        const d = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.34), mPonte);
        d.position.set(0, y0 + i * PY + (k - (n - 1) / 2) * 0.2, 0);
        d.rotation.y = Math.PI / 2 - i * GIRO;
        pontes.add(d);
      }
    }

    // ---- nucleotídeo ampliado (x = −3.5) ----
    const nuc = new THREE.Group();
    nuc.position.set(-3.5, 0, 0);
    cena.add(nuc);
    const mFos = mat(0xff9f1a), mAcu = mat(0x4aa3ff);
    const fos = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 16), mFos);
    fos.position.set(-1.3, 0.9, 0);
    nuc.add(marcar(fos, "fosfato"));
    const pent = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.25, 5), mAcu);
    pent.rotation.x = Math.PI / 2;
    nuc.add(marcar(pent, "acucar"));
    const bas = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 0.25), mBase.A);
    bas.position.set(1.4, -0.3, 0);
    nuc.add(marcar(bas, "base"));
    nuc.add(marcar(tubo([-1.3, 0.9, 0], [-0.4, 0.3, 0], 0.07, mFos), "fosfato"));
    nuc.add(marcar(tubo([0.5, -0.1, 0], [0.8, -0.3, 0], 0.07, mBase.A), "base"));
    const rF = rotulo("fosfato", { cor: "#E07A00", altura: 0.34 }); rF.position.set(-1.3, 1.7, 0);
    const rA = rotulo("pentose", { cor: "#1F6FBF", altura: 0.34 }); rA.position.set(0, -1.05, 0);
    const rB = rotulo("base", { cor: "#B85C00", altura: 0.34 }); rB.position.set(1.4, 0.45, 0);
    nuc.add(rF, rA, rB);

    // ---- RNA (fita simples) ----
    const rna = new THREE.Group();
    cena.add(rna);
    const mRib = mat(0xff6b9d, { emissive: 0x4a1028 });
    const yr0 = (-(RNA.length - 1) * PY) / 2;
    const pr = (i) => [Math.cos(i * 0.5) * 0.5 - 0.5, yr0 + i * PY, Math.sin(i * 0.5) * 0.5];
    for (let i = 0; i < RNA.length; i++) {
      const p = pr(i);
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), mRib);
      e.position.set(...p);
      rna.add(marcar(e, "rna"));
      if (i < RNA.length - 1) rna.add(marcar(tubo(p, pr(i + 1), 0.06, mRib), "rna"));
      rna.add(marcar(tubo(p, [p[0] + 0.9, p[1], p[2]], 0.09, mBase[RNA[i]]), "bases"));
    }
    const rotRNA = rotulo("RNA", { cor: "#D6336C", altura: 0.5 }); rotRNA.position.set(0, yr0 + RNA.length * PY + 0.4, 0); rna.add(rotRNA);
    const rotU = rotulo("U no lugar de T", { cor: "#D6336C", altura: 0.32 }); rotU.position.set(1.9, yr0 + 5 * PY, 0); rna.add(rotU);
    const rotDNA = rotulo("DNA", { cor: "#3815E8", altura: 0.5 }); rotDNA.position.set(0, y0 + N * PY + 0.4, 0); cena.add(rotDNA);

    return {
      animar(dt, passo, t, k) {
        const dupla = passo === 3;
        // fitas originais e novas
        const sep = dupla ? suave(limitar(t / 2)) : 0;
        const cresce = dupla ? suave(limitar((t - 1.8) / 1.8)) : 0;
        fitaB.position.x = sep * SEP;
        novaA.position.x = SEP;
        novaB.visible = novaA.visible = dupla && cresce > 0.01;
        novaB.scale.set(1, Math.max(0.001, cresce), 1);
        novaA.scale.set(1, Math.max(0.001, cresce), 1);
        novaB.position.y = novaA.position.y = (1 - cresce) * y0;
        rotAntiga.visible = rotNova.visible = dupla && cresce > 0.9;
        rotAntiga.position.set(-1.9, y0 - 0.5, 0);
        rotNova.position.set(1.9, y0 - 0.5, 0);

        const dnaVis = passo !== 4;
        fitaA.visible = fitaB.visible = dnaVis;
        // passo 5: DNA à esquerda, RNA à direita
        const desloc = passo === 5 ? -4.4 : 0;
        fitaA.position.x = desloc;
        if (!dupla) fitaB.position.x = desloc;
        rotDNA.visible = passo === 5;
        rotDNA.position.x = desloc;

        pontes.visible = rotAT.visible = rotCG.visible = passo === 2;
        nuc.visible = passo === 1;
        nuc.rotation.y = passo === 1 ? Math.sin(t * 0.6) * 0.35 : 0;

        rna.visible = passo === 4 || passo === 5;
        rotU.visible = passo === 4;
        rna.position.x = passo === 5 ? 0.6 : 0;
      },
    };
  },
});
