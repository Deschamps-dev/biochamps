// Ficha interativa: partes do encéfalo e arco reflexo
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, tubinho, curva, grupo, nome, ale, cilindro, caixa } from "./formas.js";

const PARTES = {
  frontal: { nome: "Lobo frontal", texto: "Planejamento, tomada de decisões, fala e comando dos movimentos voluntários." },
  parietal: { nome: "Lobo parietal", texto: "Tato, dor, temperatura e percepção do espaço." },
  temporal: { nome: "Lobo temporal", texto: "Audição, memória e compreensão da linguagem." },
  occipital: { nome: "Lobo occipital", texto: "Visão." },
  cerebelo: { nome: "Cerebelo", texto: "Coordena os movimentos, a postura e o equilíbrio." },
  tronco: { nome: "Tronco encefálico", curto: "Tronco", texto: "Mesencéfalo, ponte e bulbo. O bulbo controla funções vitais, como a respiração e os batimentos." },
  medula: { nome: "Medula espinhal", curto: "Medula", texto: "Liga o encéfalo ao corpo e comanda vários reflexos." },
  receptor: { nome: "Receptores da pele", texto: "Terminações nervosas que percebem o calor intenso." },
  sensitivo: { nome: "Neurônio sensitivo", texto: "Leva o impulso do receptor até a medula e entra pela raiz dorsal." },
  associativo: { nome: "Neurônio associativo", texto: "Fica na medula e passa o sinal do neurônio sensitivo ao motor." },
  motor: { nome: "Neurônio motor", texto: "Sai pela raiz ventral e leva a resposta ao músculo." },
  musculo: { nome: "Músculo", texto: "É o efetor: contrai e afasta a mão." },
};
const refl = { cam: [0, 1.2, 11.5], olhar: [0, 0.1, 0] };
const PASSOS = [
  { titulo: "O encéfalo", texto: "A frente do rosto fica à esquerda. Gire o modelo e toque em cada parte para saber o que ela faz.", cam: [-1.2, 0.8, 7.6], olhar: [0, -0.3, 0] },
  { titulo: "1. O estímulo", texto: "A mão toca uma panela quente. Os receptores da pele captam o calor e geram um impulso.", ...refl },
  { titulo: "2. Neurônio sensitivo", texto: "O impulso segue pelo neurônio sensitivo (verde) e entra na medula espinhal pela raiz dorsal.", ...refl },
  { titulo: "3. Na medula", texto: "O neurônio associativo (laranja) passa o sinal adiante. A decisão é tomada aqui, sem esperar o cérebro.", cam: [-1.8, 1.2, 7], olhar: [-2.2, 0.6, 0] },
  { titulo: "4. A resposta", texto: "O neurônio motor (roxo) sai pela raiz ventral e faz o músculo contrair. A mão se afasta.", ...refl },
  { titulo: "5. Só depois vem a dor", texto: "Outro sinal sobe pela medula até o cérebro. Quando você sente a dor, a mão já saiu do lugar.", cam: [-0.6, 2, 12.5], olhar: [-0.6, 1.2, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["frontal", "parietal", "temporal", "occipital", "cerebelo", "tronco", "medula"], passos: PASSOS,
  rotuloComecar: "Testar um reflexo ›", girarNoInicio: false, distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    // ---------- cérebro dividido em lobos (mesma forma, triângulos separados por região) ----------
    const cerebro = (pai, marca) => {
      const base = new THREE.SphereGeometry(1, 180, 120).toNonIndexed(), p = base.attributes.position, v = new THREE.Vector3(), lob = { frontal: [], parietal: [], temporal: [], occipital: [] };
      const def = (x, y, z) => { const s = 0.5 * Math.sin(9 * x + 5 * Math.sin(4 * y + 2 * z)) + 0.5 * Math.sin(10 * y + 4 * Math.sin(5 * z + 3 * x)); let r = 1 + 0.045 * Math.tanh(s * 2.2); r -= 0.16 * Math.exp(-Math.pow(z / 0.05, 2)) * (y > -0.3 ? 1 : 0); let Y = y * 1.08, Z = z * 1.05; if (y < 0) { Y *= 0.62; if (Math.abs(z) > 0.35 && x < 0.6 && x > -0.62) Y -= 0.2 * Math.sin(Math.PI * (x + 0.62) / 1.22); } return [x * r * 1.5, Y * r, Z * r]; };
      for (let i = 0; i < p.count; i += 3) { let cx = 0, cy = 0, cz = 0; const t = []; for (let k = 0; k < 3; k++) { v.fromBufferAttribute(p, i + k); cx += v.x / 3; cy += v.y / 3; cz += v.z / 3; t.push(...def(v.x, v.y, v.z)); } const q = Math.abs(cz) > 0.28 && cy < -0.02 - 0.22 * (cx + 0.1) * -1 && cy < 0.12 && cx > -0.62 && cx < 0.62 ? "temporal" : cx < -0.05 - 0.15 * cy + 0.1 ? "frontal" : cx < 0.66 ? "parietal" : "occipital"; lob[q].push(...t); }
      const cor = { frontal: 0xb9a8ff, parietal: 0x7be0bf, temporal: 0xffc58a, occipital: 0xff9fb0 };
      for (const k in lob) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(lob[k], 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat(cor[k], { roughness: 0.6 })); pai.add(marca ? marcar(m, k) : m); }
      [-1, 1].forEach((s) => { const g = new THREE.SphereGeometry(0.6, 50, 60), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), r = 1 + 0.035 * Math.sin(y * 55); q.setXYZ(i, q.getX(i) * r, y * 0.72 * r, q.getZ(i) * r * 0.95); } g.computeVertexNormals(); const m = new THREE.Mesh(g, mat(0x5a86e8)); m.position.set(0.92, -0.92, s * 0.36); pai.add(marca ? marcar(m, "cerebelo") : m); });
      const tr = tuboVar([[0.1, -0.35, 0], [0.18, -0.75, 0], [0.28, -1.15, 0], [0.36, -1.6, 0]], (u) => 0.24 + 0.14 * Math.exp(-Math.pow((u - 0.5) * 6, 2)) - 0.05 * u, mat(0xf2d14e), 40, 22); const me = tuboVar([[0.36, -1.6, 0], [0.42, -2.2, 0], [0.42, -3.1, 0]], () => 0.18, mat(0xf4efe0), 20, 18); pai.add(marca ? marcar(tr, "tronco") : tr, marca ? marcar(me, "medula") : me);
    };
    const enc = grupo(cena); cerebro(enc, true);
    // ---------- arco reflexo ----------
    const arco = grupo(cena), mini = grupo(arco); cerebro(mini, false); mini.scale.setScalar(0.62); mini.position.set(-2.55, 4.15, 0);
    arco.add(marcar(cilindro(0.95, 0.95, 0.42, mat(0xf4efe0), [-2.3, 0.6, 0], 48), "medula")); arco.children.at(-1).scale.z = 0.8; arco.children.at(-1).rotation.x = Math.PI / 2; // corte transversal de frente
    const H = grupo(arco); const mH = mat(0xb9a8c8); [[-1, 0.33], [1, 0.33], [-1, -0.33], [1, -0.33]].forEach(([s, y]) => { const m = esfera(0.24, mH, [-2.3 + s * 0.32, 0.6 + y * 0.85, 0.2], [0.8, 1.35, 0.35]); m.rotation.z = s * y * -0.8; H.add(m); }); H.add(caixa(0.6, 0.16, 0.12, mH, [-2.3, 0.6, 0.22])); marcar(H, "medula");
    const sobe = tubinho([[-2.3, 0.75, 0.1], [-2.3, 1.6, -0.1], [-2.3, 2.6, 0], [-2.3, 3.2, 0]], 0.09, mat(0xf4efe0)); arco.add(marcar(sobe, "medula"));
    // braço
    const pele = mat(0xc98d63), braco = grupo(arco); braco.position.set(1.0, -0.4, 0);
    const br = tuboVar([[0, 0, 0], [0.8, -0.35, 0], [1.6, -0.7, 0]], (u) => 0.4 - 0.12 * u, mat(0xc98d63, { transparent: true, opacity: 0.45, depthWrite: false }), 24, 22); const ante = grupo(braco); ante.position.set(1.6, -0.7, 0);
    const an = tuboVar([[0, 0, 0], [0.6, -0.42, 0], [1.2, -0.85, 0]], (u) => 0.29 - 0.1 * u, pele, 24, 20); ante.add(an, esfera(0.26, pele, [1.38, -1.0, 0], [1.05, 0.8, 0.6])); for (let i = 0; i < 4; i++) ante.add(tubinho([[1.45, -1.05, -0.17 + i * 0.11], [1.68, -1.22, -0.18 + i * 0.12], [1.78, -1.4, -0.18 + i * 0.12]], 0.05, pele, false, 10));
    braco.add(br); marcar(ante, "receptor"); const mus = esfera(0.3, mat(0xc23a40), [0.8, -0.3, 0.05], [1.9, 0.75, 0.75]); mus.rotation.z = -0.42; braco.add(marcar(mus, "musculo"));
    // panela
    const pan = grupo(arco); pan.add(cilindro(0.75, 0.68, 0.6, mat(0x55585f, { metalness: 0.5 }), [3.75, -3.15, 0], 36), cilindro(0.79, 0.79, 0.08, mat(0x33353a), [3.75, -2.82, 0], 36)); const vap = Array.from({ length: 8 }, (_, i) => { const m = esfera(0.1, mat(0xff7a3c, { transparent: true, opacity: 0.5, emissive: 0x662200 }), [0, 0, 0], [1, 1, 1], 10); pan.add(m); return m; });
    // neurônios
    const PM = [4.25, -2.3, 0.25]; const pS = [PM, [3.4, -1.5, 0.35], [2.2, 0.25, 0.4], [0.6, 1.35, 0.35], [-0.7, 1.45, 0.3], [-1.55, 1.15, 0.3], [-1.95, 0.92, 0.35]], pA = [[-1.95, 0.92, 0.35], [-2.15, 0.7, 0.42], [-1.98, 0.3, 0.38]], pM = [[-1.98, 0.3, 0.38], [-1.4, 0.0, 0.35], [-0.5, -0.35, 0.35], [0.6, -0.5, 0.4], [1.75, -0.65, 0.35]];
    const N = [[pS, 0x1c8d70, "sensitivo"], [pA, CORES.laranja, "associativo"], [pM, CORES.roxo, "motor"]].map(([p, c, id]) => { const m = tubinho(p, 0.055, mat(c), false, 80); arco.add(marcar(m, id)); return m; });
    const gang = marcar(esfera(0.16, mat(0x1c8d70), [-0.75, 1.62, 0.3]), "sensitivo"); arco.add(gang, marcar(esfera(0.12, mat(CORES.laranja), [-2.15, 0.7, 0.44]), "associativo"), marcar(esfera(0.14, mat(CORES.roxo), [-1.98, 0.3, 0.4]), "motor"));
    const pulso = Array.from({ length: 5 }, (_, i) => { const m = esfera(0.14 - i * 0.02, mat(0xffe23c, { emissive: 0xaa8800 }), [0, 0, 0], [1, 1, 1], 14); arco.add(m); return m; });
    const cS = curva(pS), cA = curva(pA), cM = curva(pM), cC = curva([[-2.1, 0.8, 0.3], [-2.3, 1.6, 0.1], [-2.3, 2.6, 0.15], [-2.4, 3.6, 0.3], [-2.55, 4.6, 0.55]]);
    const R = { 1: [nome(arco, "calor", [2.6, -3.0, 0.8], "#B03A00", 0.46)], 2: [nome(arco, "neurônio sensitivo", [0.9, 2.05, 0.6], "#1C8D70", 0.4), nome(arco, "raiz dorsal", [-1.1, 2.1, 0.6], "#141414", 0.34)], 3: [nome(arco, "neurônio associativo", [-2.3, -0.65, 0.9], "#B05F00", 0.34), nome(arco, "medula", [-3.75, 0.6, 0.6], "#141414", 0.34)], 4: [nome(arco, "neurônio motor", [-0.4, -0.95, 0.7], "#3815E8", 0.4), nome(arco, "músculo contrai", [2.2, 0.55, 0.8], "#A3202A", 0.4)], 5: [nome(arco, "ai!", [-0.9, 4.9, 0.6], "#A3202A", 0.55)] };
    return {
      animar(dt, passo, t) {
        enc.visible = passo === 0; arco.visible = passo > 0; if (!passo) return;
        let c = null, f = 0; const g = (v) => (t * v) % 1.25;
        if (passo === 1) { c = null; } if (passo === 2) { c = cS; f = g(0.35); } if (passo === 3) { c = cA; f = g(0.4); } if (passo === 4) { c = cM; f = (t % 4.5) / 1.4; } if (passo === 5) { c = cC; f = g(0.35); }
        pulso.forEach((m, i) => { m.visible = c ? f - i * 0.03 >= 0 && f - i * 0.03 <= 1 : true; if (c) { if (m.visible) m.position.copy(c.getPointAt(limitar(f - i * 0.03))); } else { const s = 0.5 + 0.5 * Math.sin(t * 6 + i); m.position.set(PM[0] - 0.12 + i * 0.07, PM[1] - 0.12 * s, PM[2]); } });
        const q = passo === 5 ? 1 : passo === 4 ? suave(limitar(((t % 4.5) - 1.4) / 0.6)) : 0; ante.rotation.z = 1.35 * q; mus.scale.set(1.9 - 0.45 * q, 0.75 + 0.35 * q, 0.75 + 0.35 * q);
        N[0].visible = true; // com a mão afastada, o trecho do antebraço acompanha o desenho até a panela: esconder nos passos 4 e 5
        N[0].material.transparent = true; N[0].material.opacity = passo >= 4 ? 1 - q : 1; N[0].visible = gang.visible = N[0].material.opacity > 0.02;
        vap.forEach((m, i) => { const h = (i / 8 + t * 0.35) % 1; m.position.set(3.4 + (i % 4) * 0.24, -2.7 + h * 0.9, 0.3 * Math.sin(i * 2)); m.scale.setScalar(Math.sin(Math.PI * h) + 0.01); });
        for (const k in R) R[k].forEach((r) => (r.visible = passo === Number(k) && (passo !== 5 || f > 0.9)));
      },
    };
  },
});
