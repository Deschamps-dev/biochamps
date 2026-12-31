// Ficha interativa: coração em corte, circulações, batimento e infarto
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, tubinho, curva, fila, grupo, nome, ale, cilindro } from "./formas.js";

const PARTES = {
  ad: { nome: "Átrio direito", texto: "Recebe o sangue rico em CO₂ que volta do corpo pelas veias cavas." },
  vd: { nome: "Ventrículo direito", texto: "Bombeia o sangue rico em CO₂ para os pulmões, pela artéria pulmonar." },
  ae: { nome: "Átrio esquerdo", texto: "Recebe dos pulmões o sangue rico em O₂, pelas veias pulmonares." },
  ve: { nome: "Ventrículo esquerdo", texto: "Bombeia o sangue rico em O₂ para todo o corpo, pela aorta. Tem a parede mais grossa." },
  aorta: { nome: "Aorta", texto: "A maior artéria do corpo. Sai do ventrículo esquerdo." },
  pulmonar: { nome: "Artéria pulmonar", texto: "Leva sangue rico em CO₂ do coração aos pulmões. É artéria porque sai do coração." },
  veiaPulm: { nome: "Veias pulmonares", texto: "Trazem sangue rico em O₂ dos pulmões ao átrio esquerdo." },
  cava: { nome: "Veias cavas", texto: "Trazem ao átrio direito o sangue rico em CO₂ do corpo." },
  valva: { nome: "Valvas", texto: "Deixam o sangue passar em um só sentido. O som do coração vem do fechamento delas." },
  septo: { nome: "Septo", texto: "Parede que separa os lados direito e esquerdo. Por isso os dois tipos de sangue não se misturam." },
  coronaria: { nome: "Artérias coronárias", curto: "Coronárias", texto: "Nutrem o próprio músculo do coração. Quando uma delas entope, ocorre o infarto." },
  pulmao: { nome: "Pulmões", texto: "Aqui o sangue perde CO₂ e recebe O₂." },
  corpo: { nome: "Capilares do corpo", texto: "Aqui o sangue entrega O₂ e nutrientes às células e recolhe CO₂." },
};
const PASSOS = [
  { titulo: "O coração em corte", texto: "O lado direito da pessoa aparece à sua esquerda, em azul: sangue rico em CO₂. O esquerdo, em vermelho: sangue rico em O₂. As cores são só um código.", cam: [0, 0.4, 8], olhar: [0, 0.2, 0] },
  { titulo: "1. Pequena circulação", texto: "Do ventrículo direito, o sangue vai aos pulmões, recebe oxigênio e volta ao átrio esquerdo.", cam: [0, 1, 11], olhar: [0, 0.8, 0] },
  { titulo: "2. Grande circulação", texto: "Do ventrículo esquerdo, o sangue vai ao corpo pela aorta, entrega oxigênio e volta ao átrio direito pelas veias cavas.", cam: [0, -0.6, 11], olhar: [0, -0.7, 0] },
  { titulo: "3. O batimento", texto: "Os átrios se contraem e enchem os ventrículos. Depois, os ventrículos se contraem (sístole) e lançam o sangue. Em seguida, tudo relaxa (diástole).", cam: [0, 0.2, 7.6], olhar: [0, 0, 0] },
  { titulo: "4. O infarto", texto: "Um coágulo bloqueia uma coronária. A região sem sangue (escura) começa a morrer. Dor no peito que não passa é emergência: ligue 192.", cam: [1, -0.1, 7.5], olhar: [0.2, -0.3, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["ad", "vd", "ae", "ve", "aorta", "pulmonar", "veiaPulm", "cava", "valva", "septo"], passos: PASSOS,
  rotuloComecar: "Seguir o sangue ›", girarNoInicio: false, distMin: 3, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide, AZ = 0x3f5bd8, VM = 0xd8323c, cor = grupo(cena);
    const forma = (p, e, c, id, dep) => { const m = esfera(1, mat(c, { transparent: true, opacity: 0.78 }), p, e, 36); m.rotation.z = dep || 0; cor.add(marcar(m, id)); m.userData.e = e; return m; };
    // músculo por trás (parede)
    const g = new THREE.SphereGeometry(1, 48, 36), pp = g.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i); const l = y < 0 ? 1 - 0.55 * y * y : 1; pp.setXYZ(i, x * 1.72 * l + 0.35 * Math.max(0, -y), y * 1.95 - 0.15, Math.min(z, 0.12) * 1.1 - 0.12); } g.computeVertexNormals();
    const musc = new THREE.Mesh(g, mat(0x9c2a30, { side: D })); cor.add(marcar(musc, "septo"));
    const ad = forma([-0.88, 0.82, 0.25], [0.62, 0.6, 0.5], AZ, "ad"), ae = forma([0.82, 0.86, 0.25], [0.58, 0.52, 0.5], VM, "ae"), vd = forma([-0.62, -0.62, 0.28], [0.58, 0.88, 0.5], AZ, "vd", 0.28), ve = forma([0.68, -0.72, 0.28], [0.46, 0.92, 0.48], VM, "ve", 0.2);
    const sep = tuboVar([[-0.05, 1.45, 0.25], [0, 0.4, 0.3], [0.08, -0.6, 0.3], [0.3, -1.65, 0.2]], (u) => 0.1 + 0.06 * Math.sin(Math.PI * u), mat(0x7c1c24)); cor.add(marcar(sep, "septo"));
    const valv = [[-0.78, 0.18, 0.55, -1], [0.76, 0.2, 0.55, 1]].map(([x, y, z]) => [-1, 1].map((s) => { const h = grupo(cor); h.position.set(x + s * 0.27, y, z); const m = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.07, 0.34), mat(0xfff2d8)); m.position.x = -s * 0.14; h.add(m); marcar(h, "valva"); h.userData.s = s; return h; })).flat();
    // vasos
    const vaso = (pts, r, c, id, pai = cor) => { const m = tubinho(pts, r, mat(c, { transparent: true, opacity: 0.8 })); pai.add(marcar(m, id)); return m; };
    vaso([[-1.15, 3.0, -0.1], [-1.12, 2.0, 0], [-0.98, 1.1, 0.15]], 0.23, AZ, "cava"); vaso([[-1.2, -2.7, -0.2], [-1.45, -1.4, -0.25], [-1.35, 0.2, -0.1], [-1.05, 0.65, 0.1]], 0.23, AZ, "cava");
    vaso([[0.55, -0.1, 0.1], [0.25, 0.9, 0.35], [0.1, 1.8, 0.2], [0.35, 2.6, -0.1], [1.05, 2.75, -0.35], [1.5, 2.1, -0.6], [1.55, 0.6, -0.9], [1.3, -1.5, -0.95], [1.1, -2.7, -0.7]], 0.27, VM, "aorta");
    vaso([[-0.4, -0.1, 0.45], [-0.22, 0.9, 0.7], [0.05, 1.7, 0.75], [0.5, 2.1, 0.45], [1.6, 2.15, 0.1], [2.5, 2.1, 0]], 0.21, AZ, "pulmonar"); vaso([[0.05, 1.7, 0.7], [-0.6, 2.1, 0.45], [-1.7, 2.15, 0.1], [-2.5, 2.1, 0]], 0.17, AZ, "pulmonar");
    [[1, 1.15], [1, 0.75], [-1, 1.35]].forEach(([s, y]) => vaso(s > 0 ? [[2.5, y + 0.2, -0.1], [1.8, y, 0], [1.1, y - 0.05, 0.15]] : [[-2.5, 1.35, -0.45], [-1, 1.3, -0.6], [0.4, 1.1, -0.3], [0.7, 0.95, 0]], 0.14, VM, "veiaPulm"));
    // pulmões e corpo
    const pul = grupo(cena); [-1, 1].forEach((s) => { const m = esfera(1, mat(0xf7a8b5, { transparent: true, opacity: 0.4, depthWrite: false }), [s * 3.05, 1.6, 0], [0.85, 1.5, 0.7]); pul.add(m); }); marcar(pul, "pulmao");
    const rede = grupo(cena); for (let i = 0; i < 9; i++) { const y = -3.3 - ale(i, 3) * 0.9, z = (ale(i, 4) - 0.5) * 1.1; [[-1.2, 0, AZ], [0, 1.1, VM]].forEach(([a, b, c], k) => rede.add(tubinho(k ? [[0, y, z], [0.55, y + 0.05, z], [1.1, -2.7, -0.7]] : [[-1.2, -2.7, -0.2], [-0.65, y - 0.05, z], [0, y, z]], 0.045, mat(c), false, 20))); } marcar(rede, "corpo"); const rC = nome(rede, "corpo", [0, -4.7, 0.5], "#141414", 0.5);
    const rP = nome(pul, "pulmões", [0, 3.7, 0], "#141414", 0.5);
    // sangue
    const hem = (c) => () => esfera(0.12, mat(c, { emissive: c, emissiveIntensity: 0.35 }), [0, 0, 0], [1, 0.6, 1], 12);
    const lado = (s) => [curva([[-0.62, -0.7, 0.8], [-0.22, 0.9, 0.95], [0.05, 1.7, 1], [s * 1.2, 2.15, 0.45], [s * 2.9, 2.2, 0.4]]), curva(s > 0 ? [[2.9, 2.2, 0.4], [3.1, 1.4, 0.5], [2.4, 1.0, 0.3], [1.4, 0.8, 0.5], [0.82, 0.8, 0.8]] : [[-2.9, 2.2, 0.4], [-3.1, 1.6, 0.4], [-2.4, 1.35, 0], [-0.8, 1.45, -0.2], [0.3, 1.45, 0.6], [0.82, 0.85, 0.8]])];
    const pq = [1, -1].flatMap((s) => { const [a, b] = lado(s); return [fila(cena, 12, a, hem(0x2745e0), { vel: 0.12 }), fila(cena, 12, b, hem(0xff2a2a), { vel: 0.12 })]; });
    const gr = [fila(cena, 34, curva([[0.68, -0.8, 0.8], [0.28, 0.9, 0.75], [0.1, 1.8, 0.6], [0.4, 2.65, 0.3], [1.1, 2.8, 0], [1.6, 2.1, -0.2], [1.75, 0.6, -0.5], [1.45, -1.5, -0.6], [1.1, -2.7, -0.4], [0.5, -3.6, 0.4], [0, -3.7, 0.5]]), hem(0xff2a2a), { vel: 0.05 }), fila(cena, 26, curva([[0, -3.7, 0.5], [-0.6, -3.6, 0.4], [-1.2, -2.7, 0.1], [-1.7, -1.4, 0], [-1.6, 0.2, 0.2], [-1.0, 0.75, 0.8], [-0.7, -0.4, 0.85]]), hem(0x2745e0), { vel: 0.065 })];
    // coronárias (na frente)
    const cr = grupo(cor), mCr = mat(0xff5a3c); const rCr = [[[0.25, 1.35, 0.8], [0.35, 0.5, 0.88], [0.15, -0.4, 0.86], [0.35, -1.3, 0.72], [0.55, -1.75, 0.4]], [[0.32, 0.6, 0.88], [0.9, 0.2, 0.82], [1.25, -0.5, 0.45]], [[0.18, -0.3, 0.86], [0.75, -0.7, 0.82], [1.1, -1.2, 0.4]], [[0.2, 1.35, 0.8], [-0.6, 0.9, 0.85], [-1.3, 0.3, 0.55], [-1.15, -0.8, 0.45]]].map((p) => { const m = tubinho(p, 0.055, mCr, false, 40); cr.add(m); return m; }); marcar(cr, "coronaria");
    const coag = esfera(0.12, mat(0xffd45c, { emissive: 0x443000 }), [0.17, -0.12, 0.9]); cor.add(coag); const rCo = nome(cor, "coágulo", [-0.95, -0.1, 1.2], "#8A6700", 0.36);
    const morto = esfera(1, mat(0x2a1216, { transparent: true, opacity: 0 }), [0.72, -1.0, 0.36], [0.5, 0.78, 0.5]); morto.rotation.z = 0.2; cor.add(morto);
    const nn = [["AD", [-0.95, 0.85, 1.0]], ["VD", [-0.62, -0.65, 1.0]], ["AE", [0.9, 0.9, 1.0]], ["VE", [0.72, -0.85, 1.0]]].map(([x, p]) => nome(cor, x, p, "#141414", 0.32));
    const fase = nome(cena, "ventrículos: sístole", [0, -2.75, 0.8], "#A3202A", 0.4), fase2 = nome(cena, "átrios se contraem", [0, -2.75, 0.8], "#3815E8", 0.4), fase3 = nome(cena, "relaxamento: diástole", [0, -2.75, 0.8], "#1C8D70", 0.4);
    return {
      animar(dt, passo, t) {
        const c = (t * (passo === 3 ? 0.38 : 0.95)) % 1; // ciclo cardíaco
        const pa = Math.sin(Math.PI * limitar(c / 0.22)), pv = Math.sin(Math.PI * limitar((c - 0.22) / 0.38)), am = passo === 3 ? 0.17 : 0.09;
        [ad, ae].forEach((m) => { const e = m.userData.e, k = 1 - am * pa + am * 0.35 * pv; m.scale.set(e[0] * k, e[1] * k, e[2] * k); });
        [vd, ve].forEach((m) => { const e = m.userData.e, k = 1 - am * pv + am * 0.3 * pa; m.scale.set(e[0] * k, e[1] * (1 - am * 0.6 * pv), e[2] * k); });
        cor.scale.setScalar(1 - 0.02 * pv); valv.forEach((h) => { const ab = pv > 0.02 ? 0 : 1; h.rotation.z += ((h.userData.s * 1.0) * ab - h.rotation.z) * Math.min(1, dt * 14); });
        pul.visible = passo === 1; rede.visible = passo === 2; pq.forEach((f) => f.andar(t, passo === 1)); gr.forEach((f) => f.andar(t, passo === 2));
        cr.visible = passo === 4 || passo === 0; coag.visible = passo === 4; rCo.visible = passo === 4 && t > 1; const q = passo === 4 ? suave(limitar((t - 1.5) / 4)) : 0; coag.scale.setScalar(0.3 + 0.7 * limitar(t)); morto.visible = q > 0; morto.material.opacity = 0.88 * q;
        nn.forEach((r) => (r.visible = passo !== 4)); fase.visible = passo === 3 && c >= 0.22 && c < 0.6; fase2.visible = passo === 3 && c < 0.22; fase3.visible = passo === 3 && c >= 0.6;
      },
    };
  },
});
