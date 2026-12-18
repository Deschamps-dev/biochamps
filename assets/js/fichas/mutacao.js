// Ficha interativa: a dupla-hélice e os tipos de dano e mutação (substituição, UV, raios X, reparo)
import { iniciarFicha, CORES, suave } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const BASE = { A: 0xe07a00, T: 0x3effb6, C: 0x8a5cf6, G: 0xf2c94c };
const SEQ = "ATGCTTAGCCATGTTAGC";
const PAR = { A: "T", T: "A", C: "G", G: "C" };
const PARTES = {
  helice: { nome: "Dupla-hélice de DNA", curto: "DNA", texto: "Duas fitas de nucleotídeos enroladas. As bases pareiam sempre A com T e C com G." },
  bases: { nome: "Pares de bases", curto: "Bases", texto: "A (laranja) com T (menta), C (lilás) com G (amarelo). A sequência de bases é a informação genética." },
  mutada: { nome: "Base trocada", texto: "Substituição: um par de bases foi trocado por outro. Pode mudar um aminoácido da proteína, como na anemia falciforme." },
  dimero: { nome: "Dímero de timina", texto: "A radiação UV une duas timinas vizinhas da mesma fita. O DNA se deforma e a duplicação pode errar." },
};

const N = SEQ.length, PASSO_Y = 0.42, GIRO = 0.6, RAIO = 1.1;
const y0 = (-(N - 1) * PASSO_Y) / 2;

const PASSOS = [
  { titulo: "O DNA e suas mutações", texto: "Uma dupla-hélice de DNA. Gire, aproxime e toque nas partes.", cam: [0, 1, 10], olhar: [0, 0, 0] },
  { titulo: "1. Pares de bases", texto: "A informação está na sequência de bases: A pareia com T e C com G. Mutação é qualquer mudança permanente nessa sequência.", cam: [2, 1, 6], olhar: [0, 0.5, 0] },
  { titulo: "2. Substituição", texto: "Um par C–G foi trocado por T–A. É uma mutação gênica por substituição. Se o códon mudar de aminoácido, a proteína muda. Se não mudar (código degenerado), a mutação é silenciosa.", cam: [3, 0.6, 5], olhar: [0, y0 + 9 * PASSO_Y, 0] },
  { titulo: "3. Radiação UV: dímero de timina", texto: "A luz UV une duas timinas vizinhas da mesma fita. O DNA dobra nesse ponto. Se o dano não for reparado, pode surgir uma mutação, e é assim que o excesso de sol aumenta o risco de câncer de pele.", cam: [3, -1.5, 5], olhar: [0, y0 + 4.5 * PASSO_Y, 0] },
  { titulo: "4. Raios X: quebra das fitas", texto: "Raios X são ionizantes: podem quebrar as duas fitas do DNA. Células que se dividem muito (medula óssea, pele, intestino, gônadas) são as mais afetadas.", cam: [0, 2, 7], olhar: [0, y0 + 13.5 * PASSO_Y, 0] },
  { titulo: "5. Reparo", texto: "Enzimas de reparo reconhecem e corrigem grande parte dos danos. Mutações que escapam ao reparo nas células germinativas podem passar aos filhos.", cam: [0, 1, 10], olhar: [0, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["helice", "bases", "mutada", "dimero"],
  passos: PASSOS,
  rotuloComecar: "Ver o DNA ›",
  distMin: 3, distMax: 22,
  construir({ THREE, cena, mat, marcar }) {
    const fitaMat = mat(CORES.roxo), fitaMat2 = mat(0x2509b0);
    const pares = [];
    const pos = (i, lado) => {
      const a = i * GIRO + (lado ? Math.PI : 0);
      return [Math.cos(a) * RAIO, y0 + i * PASSO_Y, Math.sin(a) * RAIO];
    };
    const grupoCima = new THREE.Group(); // parte acima da quebra (passo 4)
    cena.add(grupoCima);
    for (let i = 0; i < N; i++) {
      const alvo = i >= 14 ? grupoCima : cena;
      for (const lado of [0, 1]) {
        const p = pos(i, lado);
        const esf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), lado ? fitaMat2 : fitaMat);
        esf.position.set(...p);
        alvo.add(marcar(esf, "helice"));
        if (i < N - 1 && i !== 13) alvo.add(marcar(tubo(p, pos(i + 1, lado), 0.06, lado ? fitaMat2 : fitaMat), "helice"));
      }
      const b1 = SEQ[i], b2 = PAR[b1];
      const p1 = pos(i, 0), p2 = pos(i, 1), meio = [(p1[0] + p2[0]) / 2, p1[1], (p1[2] + p2[2]) / 2];
      const m1 = mat(BASE[b1]), m2 = mat(BASE[b2]);
      const t1 = tubo(p1, meio, 0.09, m1), t2 = tubo(meio, p2, 0.09, m2);
      const parte = i === 9 ? "mutada" : i === 4 || i === 5 ? "dimero" : "bases";
      alvo.add(marcar(t1, parte), marcar(t2, parte));
      pares.push({ i, t1, t2, m1, m2, b1 });
    }
    // timinas 4 e 5 (fita 0 = "T","T" em SEQ[4], SEQ[5])
    const ponteUV = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20), mat(0xff3b6b, { emissive: 0x551020 }));
    const pa = pos(4, 0), pb = pos(5, 0);
    ponteUV.position.set((pa[0] + pb[0]) / 2 * 0.75, (pa[1] + pb[1]) / 2, (pa[2] + pb[2]) / 2 * 0.75);
    ponteUV.rotation.y = Math.PI / 2;
    cena.add(marcar(ponteUV, "dimero"));
    const raios = [];
    for (let k = 0; k < 3; k++) {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), mat(0xb46cff, { emissive: 0x7a2cff, transparent: true, opacity: 0.8 }));
      r.rotation.z = 0.9; cena.add(r); raios.push(r);
    }
    const rotMut = rotulo("C–G → T–A", { cor: "#E07A00", altura: 0.34 }); rotMut.position.set(2.2, y0 + 9 * PASSO_Y, 0); cena.add(rotMut);
    const rotUV = rotulo("UV", { cor: "#8A5CF6", altura: 0.4 }); cena.add(rotUV);
    const rotX = rotulo("raios X", { cor: "#141414", altura: 0.36 }); rotX.position.set(2.3, y0 + 13.5 * PASSO_Y, 0); cena.add(rotX);
    const corC = new THREE.Color(BASE.C), corG = new THREE.Color(BASE.G), corT = new THREE.Color(BASE.T), corA = new THREE.Color(BASE.A);
    const mut = pares[9]; // SEQ[9] = 'C'

    return {
      animar(dt, passo, t, k) {
        // substituição a partir do passo 2 (desfeita no reparo? não: mutação é permanente)
        const s = passo >= 2 && passo <= 4 ? suave(Math.min(1, t / 1)) : passo === 5 ? 1 : 0;
        const fator = passo >= 2 ? (passo === 2 ? s : 1) : 0;
        mut.m1.color.lerpColors(corC, corT, fator);
        mut.m2.color.lerpColors(corG, corA, fator);
        rotMut.visible = passo === 2;
        // UV
        const uv = passo === 3;
        ponteUV.visible = uv || passo === 4;
        ponteUV.scale.setScalar(uv ? suave(Math.min(1, t / 1.2)) : passo === 4 ? 1 : 0.001);
        raios.forEach((r, i) => {
          r.visible = uv && t < 2.2;
          const f = (t * 1.2 + i * 0.3) % 1;
          r.position.set(3.2 - f * 2.6, y0 + 4.5 * PASSO_Y + 2.2 - f * 2.2 + i * 0.25, 0.4);
        });
        rotUV.visible = uv; rotUV.position.set(3, y0 + 4.5 * PASSO_Y + 1.6, 0);
        // raios X: a parte de cima se afasta; no reparo volta
        const q = passo === 4 ? suave(Math.min(1, t / 1)) : 0;
        grupoCima.position.y += (q * 0.9 - grupoCima.position.y) * k;
        grupoCima.rotation.z += (q * 0.25 - grupoCima.rotation.z) * k;
        rotX.visible = passo === 4;
        if (passo === 0) cena.rotation.y = 0;
      },
    };
  },
});
