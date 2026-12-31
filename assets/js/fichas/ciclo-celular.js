// Ficha interativa: relógio do ciclo celular, duplicação do DNA, pontos de checagem e tumor
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  g1: { nome: "Fase G1", curto: "G1", texto: "A célula cresce, produz proteínas e organelas. É a fase de duração mais variável. Cada cromossomo tem uma cromátide." },
  s: { nome: "Fase S", curto: "S", texto: "S de síntese: o DNA é duplicado. Cada cromossomo passa a ter duas cromátides-irmãs." },
  g2: { nome: "Fase G2", curto: "G2", texto: "A célula continua a crescer, confere o DNA duplicado e se prepara para a divisão." },
  m: { nome: "Fase M", curto: "M", texto: "Mitose e citocinese. É a parte mais curta do ciclo e forma duas células-filhas." },
  celula: { nome: "Célula", texto: "Ela cresce na interfase e se divide na fase M." },
  nucleo: { nome: "Núcleo", texto: "Guarda o DNA, que fica descondensado durante a interfase." },
  cromatide: { nome: "Cromátide", texto: "Cópia do cromossomo. As duas cópias idênticas, unidas pelo centrômero, são cromátides-irmãs." },
  centromero: { nome: "Centrômero", texto: "Região que mantém unidas as cromátides-irmãs." },
  checagem: { nome: "Ponto de checagem", texto: "Proteínas conferem as condições da célula e o DNA. Se há erro, o ciclo para até o reparo." },
  tumor: { nome: "Células de tumor", texto: "Dividem-se sem obedecer aos sinais de controle e se acumulam." },
};
const PASSOS = [
  { titulo: "O relógio da célula", texto: "O anel mostra as fases do ciclo. Toque em G1, S, G2 e M para saber o que acontece em cada uma. Os tamanhos não estão em escala.", cam: [0, 0.6, 11], olhar: [0, 0, 0] },
  { titulo: "1. G1: crescer", texto: "A célula recém-formada cresce e trabalha. Se não for se dividir, ela pode sair do ciclo e ficar em G0.", cam: [0, 0.6, 10], olhar: [0, 0, 0] },
  { titulo: "2. S: duplicar o DNA", texto: "Cada cromossomo é copiado. As duas cromátides-irmãs ficam unidas pelo centrômero. O número de cromossomos não muda: o que dobra é a quantidade de DNA.", cam: [0, 0.4, 10], olhar: [0, 0, 0] },
  { titulo: "3. G2: conferir", texto: "A célula termina de crescer e verifica se o DNA foi copiado por inteiro e sem erros.", cam: [0, 0.6, 10], olhar: [0, 0, 0] },
  { titulo: "4. M: dividir", texto: "Na mitose, o núcleo se divide. Na citocinese, o citoplasma. Surgem duas células-filhas iguais.", cam: [0, 0.6, 10], olhar: [0, 0, 0] },
  { titulo: "5. Pontos de checagem", texto: "O ponteiro para nos pontos de checagem. Com o DNA em ordem, o sinal fica verde e o ciclo segue. Com erro, a célula tenta reparar ou entra em apoptose.", cam: [0, 0.6, 11], olhar: [0, 0, 0] },
  { titulo: "6. Sem controle: o tumor", texto: "Mutações em genes que controlam o ciclo podem fazer a célula se dividir sem parar. As células se acumulam e formam um tumor.", cam: [0, 1, 11], olhar: [0, 0, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["g1", "s", "g2", "m"], passos: PASSOS, envolventes: ["celula"],
  rotuloComecar: "Girar o ciclo ›", girarNoInicio: false, distMin: 4, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const anel = new THREE.Group(); cena.add(anel);
    // fases em sentido horário a partir do topo
    const fases = [["g1", 0, 0.42, 0x3815e8, "G1"], ["s", 0.42, 0.72, 0x1c8d70, "S"], ["g2", 0.72, 0.9, 0xe07a00, "G2"], ["m", 0.9, 1, 0xe5484d, "M"]];
    const arcos = {};
    for (const [id, a, b, cor, nome] of fases) {
      const arco = (b - a) * Math.PI * 2 - 0.05;
      const m = new THREE.Mesh(new THREE.TorusGeometry(3, 0.3, 14, 60, arco), mat(cor));
      m.rotation.z = Math.PI / 2 - b * Math.PI * 2 + 0.025;
      anel.add(marcar(m, id)); arcos[id] = m;
      const ang = Math.PI / 2 - ((a + b) / 2) * Math.PI * 2;
      const r = rotulo(nome, { cor: "#" + cor.toString(16).padStart(6, "0"), altura: 0.6 });
      r.position.set(Math.cos(ang) * 3.85, Math.sin(ang) * 3.85, 0.1); anel.add(r);
    }
    const pont = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), mat(CORES.menta, { emissive: 0x0f3b2f })); anel.add(pont);
    const checks = [0.4, 0.88].map((p) => {
      const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.4), mat(0x1c8d70)); const a = Math.PI / 2 - p * Math.PI * 2;
      c.position.set(Math.cos(a) * 3, Math.sin(a) * 3, 0.45); anel.add(marcar(c, "checagem")); return c;
    });
    const mCel = mat(0xb9b0ff, { transparent: true, opacity: 0.38, depthWrite: false }), mNuc = mat(0x6f5cff, { transparent: true, opacity: 0.8 });
    const cels = [0, 1].map(() => {
      const g = new THREE.Group(); cena.add(g);
      g.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 24), mCel), "celula"));
      g.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 18), mNuc), "nucleo")); return g;
    });
    // cromossomo que se duplica
    const cromo = new THREE.Group(); cena.add(cromo);
    const lado = (cor) => { const g = new THREE.Group(); const m = mat(cor); for (const d of [-1, 1]) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.9, 8, 14), m); b.position.y = d * 0.62; g.add(b); } cromo.add(marcar(g, "cromatide")); return g; };
    const c1 = lado(0xe5484d), c2 = lado(0xff8f7a);
    const cen = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), mat(CORES.menta)); cen.position.z = 0.12; cromo.add(marcar(cen, "centromero"));
    const rIrm = rotulo("cromátides-irmãs", { cor: "#E5484D", altura: 0.38 }); rIrm.position.y = 1.85; cromo.add(rIrm);
    // tumor
    const tum = new THREE.Group(); cena.add(tum); const mT = mat(0xe5484d), mN = mat(0xb9b0ff);
    const bolas = [];
    for (let i = 0; i < 60; i++) {
      const y = 1 - (2 * (i % 30) + 1) / 30, r = Math.sqrt(1 - y * y), f = i * 2.4, R = i < 30 ? 1.05 : 2;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.44, 14, 10), mT); b.position.set(Math.cos(f) * r * R, y * R, Math.sin(f) * r * R); tum.add(marcar(b, "tumor")); bolas.push(b);
    }
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), mN); b.position.set(Math.cos(a) * 3.5, Math.sin(a) * 3.5, 0); tum.add(marcar(b, "celula")); }
    const por = (p) => { const a = Math.PI / 2 - p * Math.PI * 2; pont.position.set(Math.cos(a) * 3, Math.sin(a) * 3, 0.32); };
    return {
      animar(dt, passo, t) {
        anel.visible = passo <= 5; tum.visible = passo === 6; cromo.visible = passo === 2;
        const alvoFase = ["", "g1", "s", "g2", "m"][passo];
        for (const [id] of fases) arcos[id].scale.setScalar(alvoFase === id ? 1.04 : 1);
        cels[0].visible = passo !== 2 && passo !== 6; cels[1].visible = passo === 4;
        cels[0].position.x = cels[1].position.x = 0; let e = 1.15;
        checks.forEach((c) => { c.visible = passo === 5 || passo === 0; c.rotation.y += dt; c.material.color.setHex(0x1c8d70); });
        if (passo === 0) por((t / 14) % 1);
        if (passo === 1) { const s = (t % 5) / 5; por(0.02 + s * 0.38); e = 0.8 + 0.35 * s; }
        if (passo === 2) { const s = suave(limitar((t % 6) / 4)); por(0.44 + s * 0.26); c1.position.x = -0.24 * s; c2.position.x = 0.24 * s; c2.scale.setScalar(0.001 + s); rIrm.visible = s > 0.8; cromo.rotation.y = Math.sin(t * 0.7) * 0.4; cromo.scale.setScalar(1.15); }
        if (passo === 3) { const s = (t % 5) / 5; por(0.74 + s * 0.14); e = 1.15 + 0.1 * s; }
        if (passo === 4) { const s = suave(limitar((t % 5) / 3)); por(0.91 + 0.08 * limitar((t % 5) / 4)); cels[0].position.x = -1.15 * s; cels[1].position.x = 1.15 * s; e = 1.2 - 0.38 * s; }
        if (passo === 5) {
          const c = t % 10; const erro = c > 5; let p;
          if (c < 2) p = (c / 2) * 0.4; else if (c < 3) p = 0.4; else if (c < 5) p = 0.4 + ((c - 3) / 2) * 0.48; else p = 0.88;
          por(p); if (erro) checks[1].material.color.setHex(Math.sin(t * 6) > 0 ? 0xe5484d : 0x7a1518);
        }
        cels[0].scale.setScalar(e); cels[1].scale.setScalar(e);
        if (passo === 6) { const n = 2 + limitar(t / 6) * 58; bolas.forEach((b, i) => b.scale.setScalar(Math.max(0.001, limitar(n - i)))); tum.rotation.y = Math.sin(t * 0.3) * 0.4; }
      },
    };
  },
});
