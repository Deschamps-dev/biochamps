// Ficha interativa: insulina, glucagon e diabetes
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, tuboVar, curva, fila, grupo, nome, ale, caixa, cilindro } from "./formas.js";

const PARTES = {
  vaso: { nome: "Vaso sanguíneo", curto: "Sangue", texto: "Leva glicose e hormônios. Glicemia é a concentração de glicose no sangue." },
  glicose: { nome: "Glicose", texto: "Principal combustível das células. Vem da digestão ou do glicogênio do fígado." },
  pancreas: { nome: "Pâncreas", texto: "Nas ilhotas pancreáticas, as células beta produzem insulina e as células alfa produzem glucagon." },
  figado: { nome: "Fígado", texto: "Guarda glicose na forma de glicogênio e a devolve ao sangue quando ela falta." },
  celula: { nome: "Célula muscular", curto: "Célula", texto: "Precisa da insulina para captar bastante glicose quando está em repouso." },
  receptor: { nome: "Receptor de insulina", curto: "Receptor", texto: "Proteína da membrana que reconhece a insulina e avisa a célula." },
  canal: { nome: "Transportador de glicose", curto: "Transportador", texto: "Proteína que leva a glicose para dentro da célula. A insulina aumenta o número deles na membrana." },
  insulina: { nome: "Insulina", texto: "Hormônio que reduz a glicemia." },
  glucagon: { nome: "Glucagon", texto: "Hormônio que aumenta a glicemia. Age principalmente no fígado." },
};
const V = { cam: [0, 0.4, 11.5], olhar: [0, 0, 0] };
const PASSOS = [
  { titulo: "Quem controla a glicose?", texto: "Em cima, o pâncreas e o fígado. No meio, o vaso sanguíneo. Embaixo, uma célula do músculo. Toque em cada um.", ...V },
  { titulo: "1. Depois do almoço", texto: "A glicose da digestão entra no sangue e a glicemia sobe. As células beta do pâncreas percebem e liberam insulina (roxa).", ...V },
  { titulo: "2. A insulina abre caminho", texto: "A insulina se liga ao receptor. A célula leva transportadores à membrana, e a glicose entra. O fígado também guarda glicose como glicogênio.", ...V },
  { titulo: "3. Em jejum", texto: "A glicemia cai. O pâncreas libera glucagon (laranja), e o fígado quebra glicogênio e devolve glicose ao sangue.", ...V },
  { titulo: "4. Diabetes tipo 1", texto: "As células beta foram destruídas: falta insulina. A glicose sobra no sangue, e a pessoa precisa aplicar insulina.", ...V },
  { titulo: "5. Diabetes tipo 2", texto: "Há insulina, mas as células respondem mal a ela. É a resistência à insulina. Pouca glicose entra, e a glicemia fica alta.", ...V },
];
iniciarFicha({
  partes: PARTES, chips: ["vaso", "glicose", "pancreas", "figado", "celula", "receptor", "canal"], passos: PASSOS, envolventes: ["celula", "vaso"],
  rotuloComecar: "Hora do almoço ›", girarNoInicio: false, distMin: 4, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide;
    const vaso = cilindro(0.95, 0.95, 8.4, mat(0xf08a8a, { transparent: true, opacity: 0.3, side: D, depthWrite: false }), [0, 0.3, 0], 40); vaso.rotation.z = Math.PI / 2; cena.add(marcar(vaso, "vaso"));
    const fig = grupo(cena); const f1 = esfera(1, mat(0x8a2f2a), [-1.75, 2.75, -0.2], [1.35, 0.7, 0.7]); f1.rotation.z = 0.2; fig.add(f1); marcar(fig, "figado");
    const pan = tuboVar([[0.7, 2.6, 0], [1.3, 2.75, 0], [2.1, 2.7, 0], [2.95, 3.0, 0]], (u) => 0.48 * (1 - 0.6 * u) * (1 + 0.09 * Math.sin(u * 60)) * Math.sqrt(Math.min(1, u * 12 + 0.1)), mat(0xf2c14e)); cena.add(marcar(pan, "pancreas"));
    const ilh = Array.from({ length: 8 }, (_, i) => { const m = esfera(0.13, mat(CORES.roxo), [1.0 + i * 0.22, 2.72 + 0.12 * Math.sin(i * 2), 0.42 - i * 0.03], [1, 1, 0.6], 14); cena.add(marcar(m, "pancreas")); return m; });
    // glicogênio no fígado
    const glg = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), mat(CORES.menta, { emissive: 0x0a3a28 })); m.position.set(-1.75 + (ale(i, 2) - 0.5) * 1.6, 2.75 + (ale(i, 3) - 0.5) * 0.7, 0.5); cena.add(m); return m; });
    // célula
    const cel = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 30), mat(0xf6c8b0, { transparent: true, opacity: 0.5, side: D, depthWrite: false })); cel.scale.set(3.4, 1.35, 1.2); cel.position.y = -2.75; cena.add(marcar(cel, "celula")); cena.add(marcar(esfera(0.42, mat(0xb0644a), [2.1, -2.9, 0]), "celula"));
    const topo = (x) => -2.75 + 1.35 * Math.sqrt(1 - (x / 3.4) ** 2);
    const rec = [-1.9, 1.7].map((x) => { const g = grupo(cena); g.position.set(x, topo(x), 0.35); [-1, 1].forEach((s) => { const m = caixa(0.13, 0.5, 0.2, mat(CORES.verde), [s * 0.15, 0.2, 0]); m.rotation.z = -s * 0.35; g.add(m); }); g.add(cilindro(0.1, 0.1, 0.5, mat(CORES.verde), [0, -0.2, 0])); return marcar(g, "receptor"); });
    const can = [-0.9, 0, 0.9].map((x) => { const g = grupo(cena); [-1, 1].forEach((s) => g.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 6, 14), mat(0x2c7bd6)))); g.children.forEach((m, i) => (m.position.x = i ? 0.2 : -0.2)); g.position.set(x, topo(x), 0.35); g.userData.x = x; return marcar(g, "canal"); });
    // glicose
    const gG = new THREE.CylinderGeometry(0.13, 0.13, 0.09, 6); const mG = mat(CORES.menta, { emissive: 0x0a5a40 });
    const gs = Array.from({ length: 64 }, (_, i) => { const m = new THREE.Mesh(gG, mG); m.rotation.x = Math.PI / 2; cena.add(marcar(m, "glicose")); m.userData = { f: ale(i, 2), y: (ale(i, 3) - 0.5) * 1.3, z: (ale(i, 4) - 0.5) * 1.1, i }; return m; });
    const ent = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(gG, mG); m.rotation.x = Math.PI / 2; cena.add(m); return m; });
    const vindo = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(gG, mG); m.rotation.x = Math.PI / 2; cena.add(m); return m; });
    const hor = (c, n, id) => Array.from({ length: n }, () => { const m = esfera(0.11, mat(c, { emissive: c, emissiveIntensity: 0.3 }), [0, 0, 0], [1, 1, 1], 14); cena.add(marcar(m, id)); return m; });
    const ins = hor(CORES.roxo, 12, "insulina"), glu = hor(CORES.laranja, 12, "glucagon");
    // medidor
    const med = grupo(cena); med.position.set(3.65, -0.2, 0.6); med.add(caixa(0.3, 2.6, 0.08, mat(0xe6e3f7))); const niv = caixa(0.3, 1, 0.12, mat(CORES.verde)); med.add(niv); nome(med, "glicemia", [-0.1, 1.65, 0], "#141414", 0.34); let nv = 0.4;
    const cN = [new THREE.Color(0xe07a00), new THREE.Color(0x1c8d70), new THREE.Color(0xc22020)];
    const x1 = nome(cena, "sem insulina", [1.9, 3.65, 0.5], "#A3202A", 0.38), x2 = nome(cena, "a célula responde mal", [0, -4.35, 0.8], "#A3202A", 0.38), nI = nome(cena, "insulina", [1.9, 3.75, 0.5], "#3815E8", 0.38), nG = nome(cena, "glucagon", [1.9, 3.75, 0.5], "#B05F00", 0.38), nF = nome(cena, "glicogênio", [-1.8, 3.85, 0.5], "#1C8D70", 0.38);
    const pc = [1.6, 2.4], v = new THREE.Vector3();
    return {
      animar(dt, passo, t) {
        const alvo = [0.42, 0.42 + 0.4 * limitar(t / 4), 0.82 - 0.4 * limitar((t - 1) / 7), 0.18 + 0.24 * limitar((t - 3) / 6), 0.92, 0.85][passo]; nv += (alvo - nv) * Math.min(1, dt * 2);
        niv.scale.y = 2.6 * nv; niv.position.y = -1.3 + 1.3 * nv; niv.material.color.copy(nv > 0.62 ? cN[2] : nv < 0.27 ? cN[0] : cN[1]);
        gs.forEach((m, i) => { const d = m.userData; d.f = (d.f + dt * 0.05) % 1; m.visible = i < 64 * nv; m.position.set(-4.1 + 8.2 * d.f, 0.3 + d.y, d.z); m.rotation.z += dt; });
        const temIns = passo === 1 || passo === 2 || passo === 5, aberto = passo === 2 ? suave(limitar((t - 2) / 1.5)) : passo === 5 ? 0.12 : 0;
        ins.forEach((m, i) => { m.visible = temIns; if (!temIns) return; const f = (i / 12 + t * 0.09) % 1, a = suave(limitar(f / 0.35)), b = suave(limitar((f - 0.35) / 0.45)); const r = rec[i % 2].position; m.position.set(pc[0] + (r.x - pc[0]) * (passo === 1 ? 0.2 * a - 0.9 * b * (i % 3 - 1) : b) + 0.1 * Math.sin(i), pc[1] - 2.0 * a - (passo === 1 ? 0 : b * (0.4 - r.y - 0.42)), 0.5); });
        glu.forEach((m, i) => { m.visible = passo === 3; if (!m.visible) return; const f = (i / 12 + t * 0.1) % 1, a = suave(limitar(f / 0.4)), b = suave(limitar((f - 0.45) / 0.5)); m.position.set(1.6 - 0.3 * a - 2.7 * b, 2.4 - 1.5 * a + 1.45 * b, 0.6); });
        can.forEach((g, i) => { g.children.forEach((m, k) => (m.position.x = (k ? 1 : -1) * (0.14 + 0.09 * aberto))); g.position.y = topo(g.userData.x) - (passo === 0 || passo === 2 ? 0 : 0) - (passo === 0 ? 0 : 0.75 * (1 - aberto)); });
        ent.forEach((m, i) => { const on = passo === 2 ? t > 3 : passo === 5 ? i < 2 : false; m.visible = on; if (!on) return; const f = (i / 14 + t * 0.16) % 1, x = can[i % 3].userData.x; m.position.set(x + (f > 0.6 ? (f - 0.6) * (i % 2 ? 2.2 : -2.2) : 0), 0 - 3.0 * f, 0.4); });
        vindo.forEach((m, i) => { const on = passo === 1 || (passo === 2 && t > 2) || (passo === 3 && t > 3); m.visible = on; if (!on) return; const f = (i / 12 + t * 0.15) % 1; if (passo === 1) m.position.set(-4.6 + 2.4 * f, -1.1 + 1.3 * suave(f), 0.4); else { const g = passo === 2 ? f : 1 - f; m.position.set(-1.6 + 0.5 * Math.sin(i), 0.5 + 2.1 * g, 0.65); } });
        const qg = passo === 2 ? 8 + 14 * limitar((t - 2) / 7) : passo === 3 ? 22 - 14 * limitar((t - 3) / 7) : 14; glg.forEach((m, i) => { m.visible = i < qg; m.rotation.y += dt; });
        ilh.forEach((m, i) => { m.material.color.setHex(passo === 4 ? 0x8d8d96 : passo === 3 ? CORES.laranja : CORES.roxo); m.scale.setScalar(passo === 4 ? 0.7 : 1); });
        x1.visible = passo === 4; x2.visible = passo === 5; nI.visible = passo === 1 || passo === 2 || passo === 5; nG.visible = passo === 3; nF.visible = passo === 2 || passo === 3;
      },
    };
  },
});
