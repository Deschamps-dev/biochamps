// Ficha interativa: vaso sanguíneo em corte, hemácias, diapedese e coagulação
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  hemacia: { nome: "Hemácia", curto: "Hemácias", texto: "Disco bicôncavo cheio de hemoglobina, que transporta oxigênio. Nos mamíferos não tem núcleo e vive cerca de 120 dias." },
  leucocito: { nome: "Leucócito", curto: "Leucócitos", texto: "Célula de defesa, com núcleo. Este é um neutrófilo, de núcleo segmentado, que fagocita bactérias." },
  plaqueta: { nome: "Plaqueta", curto: "Plaquetas", texto: "Fragmento de megacariócito. Adere ao vaso lesado e participa da coagulação." },
  plasma: { nome: "Plasma", curto: "Plasma", texto: "Matriz líquida do sangue: água, proteínas, sais, nutrientes, hormônios e excretas." },
  endotelio: { nome: "Endotélio", curto: "Parede do vaso", texto: "Epitélio simples pavimentoso que reveste os vasos por dentro." },
  oxigenio: { nome: "Oxigênio", texto: "Sai da hemoglobina e passa por difusão para as células dos tecidos." },
  tecido: { nome: "Células do tecido", texto: "Recebem oxigênio e nutrientes e devolvem gás carbônico e outras excretas." },
  bacteria: { nome: "Bactérias", texto: "Invasoras que entraram por uma lesão. Atraem os leucócitos." },
  fibrina: { nome: "Fibrina", texto: "Proteína insolúvel formada a partir do fibrinogênio, por ação da trombina. É a rede do coágulo." },
};
const PASSOS = [
  { titulo: "Dentro de um vaso sanguíneo", texto: "O vaso está aberto para você ver o sangue passar. Toque nas hemácias, nos leucócitos, nas plaquetas e na parede.", cam: [0, 2.2, 8.5], olhar: [0, 0, 0] },
  { titulo: "1. Hemácias levam oxigênio", texto: "A hemoglobina libera o oxigênio, que passa por difusão para as células do tecido ao redor do capilar.", cam: [0, 0.4, 9.5], olhar: [0, -0.6, 0] },
  { titulo: "2. Diapedese", texto: "Atraído por sinais químicos, o leucócito atravessa a parede do capilar e chega ao local da infecção.", cam: [0, 0.2, 10], olhar: [0, -0.9, 0] },
  { titulo: "3. Vaso lesado: as plaquetas chegam", texto: "Quando o vaso se rompe, ele se contrai e as plaquetas aderem à lesão. Forma-se um tampão.", cam: [0, 1.2, 8.5], olhar: [0, -0.4, 0] },
  { titulo: "4. A rede de fibrina", texto: "A trombina transforma fibrinogênio em fibrina. A rede prende hemácias e plaquetas: é o coágulo, que fecha a lesão.", cam: [0, 1, 7.5], olhar: [0, -0.7, 0] },
];
iniciarFicha({
  partes: PARTES, chips: ["hemacia", "leucocito", "plaqueta", "plasma", "endotelio"], passos: PASSOS, envolventes: ["endotelio", "plasma"], soBotao: ["plasma"],
  rotuloComecar: "Entrar no vaso ›", girarNoInicio: false, distMin: 3, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const D = THREE.DoubleSide, R = 1.5, C = 9; const ale = (i, k = 1) => { const x = Math.sin(i * 91.7 * k + 1.3) * 43758.5; return x - Math.floor(x); };
    // parede: calha aberta para cima e para a frente, em dois lados com vão no centro (lesão)
    const parede = (x0, x1, a0 = 1.82, da = Math.PI * 1.25) => { const g = new THREE.CylinderGeometry(R, R, x1 - x0, 40, 1, true, a0, da); g.rotateZ(Math.PI / 2); const m = new THREE.Mesh(g, mat(0xf08a8a, { side: D })); m.position.x = (x0 + x1) / 2; cena.add(marcar(m, "endotelio")); return m; };
    parede(-C / 2, -0.7); parede(0.7, C / 2); const tampa = parede(-0.7, 0.7);
    const nuc = []; for (let i = 0; i < 9; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), mat(0xb0404a)); n.scale.set(1.5, 0.4, 0.9); n.position.set(-4 + i, -R - 0.02, 0.1); if (Math.abs(n.position.x) > 0.8) { cena.add(marcar(n, "endotelio")); nuc.push(n); } }
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.08, R - 0.08, C, 32), mat(0xffe9a8, { transparent: true, opacity: 0.13, depthWrite: false })); pl.rotation.z = Math.PI / 2; cena.add(marcar(pl, "plasma"));
    // hemácias bicôncavas
    const pf = [[0.001, 0.05], [0.12, 0.06], [0.22, 0.11], [0.32, 0.12], [0.4, 0.06], [0.42, 0], [0.4, -0.06], [0.32, -0.12], [0.22, -0.11], [0.12, -0.06], [0.001, -0.05]].map((p) => new THREE.Vector2(...p));
    const gH = new THREE.LatheGeometry(new THREE.SplineCurve(pf).getPoints(30).map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y)), 28); const mH = mat(0xd3222a, { side: D });
    const flui = [];
    const poeF = (o, i, r = 1) => { const a = ale(i, 3) * Math.PI * 2, d = Math.sqrt(ale(i, 5)) * (R - 0.55) * r; o.userData.b = { f: ale(i, 7), y: Math.cos(a) * d, z: Math.sin(a) * d, v: 0.055 + ale(i, 2) * 0.03, g: ale(i, 4) * 3 }; flui.push(o); cena.add(o); };
    for (let i = 0; i < 34; i++) { const h = new THREE.Mesh(gH, mH); h.rotation.set(ale(i, 8) * 3, 0, ale(i, 9) * 3); marcar(h, "hemacia"); poeF(h, i); h.userData.tipo = "h"; }
    const mP = mat(0xffd45c); for (let i = 0; i < 20; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mP); p.scale.y = 0.5; marcar(p, "plaqueta"); poeF(p, i + 60); }
    const leuco = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 20), mat(0xe8e4ff, { transparent: true, opacity: 0.6 }))); const m = mat(CORES.roxo); [[-0.18, 0.08], [0.02, -0.12], [0.2, 0.1]].forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), m); n.position.set(x, y, 0.1); g.add(n); }); return marcar(g, "leucocito"); };
    for (let i = 0; i < 2; i++) poeF(leuco(), i * 7 + 90, 0.7);
    // tecido vizinho
    const tec = new THREE.Group(); cena.add(tec); for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.85, 1.2), mat(0xf6c8b0)); c.position.set(-3.6 + i * 1.2, -3, 0); const n = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), mat(0xb0644a)); n.position.set(-3.6 + i * 1.2, -3, 0.6); tec.add(marcar(c, "tecido"), marcar(n, "tecido")); }
    const o2 = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 9), mat(0x4aa3ff, { emissive: 0x0a2a55 })); m.userData.f = i / 26; m.userData.x = (ale(i, 6) - 0.5) * 6.5; cena.add(marcar(m, "oxigenio")); return m; });
    const rO = rotulo("O₂", { cor: "#2C7BD6", altura: 0.42 }); rO.position.set(2.6, -2.05, 1.1); cena.add(rO);
    // diapedese
    const dia = leuco(); cena.add(dia); const bact = Array.from({ length: 5 }, (_, i) => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.22, 6, 10), mat(CORES.verde)); b.position.set(1.2 + (i % 3) * 0.4, -2.75 - Math.floor(i / 3) * 0.4, 1.0); b.rotation.z = i; cena.add(marcar(b, "bacteria")); return b; });
    // tampão e fibrina, sobre a lesão (parte de baixo do vaso)
    const tam = Array.from({ length: 34 }, (_, i) => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 9), mP); p.scale.y = 0.6; p.userData.o = new THREE.Vector3((ale(i, 13) - 0.5) * 1.5, -R + 0.05 + (ale(i, 14) - 0.4) * 0.35, (ale(i, 15) - 0.35) * 1.5); cena.add(marcar(p, "plaqueta")); return p; });
    const fib = []; for (let i = 0; i < 36; i++) { const a = ale(i, 16) * Math.PI * 2; const p = [0, 1, 2, 3].map((k) => new THREE.Vector3(Math.cos(a) * (k - 1.5) * 0.65 + (ale(i * 4 + k, 17) - 0.5) * 0.5, -R + 0.25 + (ale(i * 4 + k, 18) - 0.3) * 0.7, 0.25 + Math.sin(a) * (k - 1.5) * 0.5 + (ale(i * 4 + k, 19) - 0.5) * 0.4)); const f = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 20, 0.02, 5), mat(0xffffff, { emissive: 0x555566 })); cena.add(marcar(f, "fibrina")); fib.push(f); }
    const presas = Array.from({ length: 6 }, (_, i) => { const h = new THREE.Mesh(gH, mH); h.position.set(-0.75 + (i % 3) * 0.75, -R + 0.42 + Math.floor(i / 3) * 0.2, -0.15 + Math.floor(i / 3) * 0.75); h.rotation.set(i, 0, i * 2); cena.add(marcar(h, "hemacia")); return h; });
    const rot = [rotulo("plaquetas", { cor: "#8A6700", altura: 0.38 }), rotulo("fibrina", { cor: "#3815E8", altura: 0.38 })]; rot.forEach((r) => { r.position.set(0, -2.25, 0.9); cena.add(r); });
    const sai = Array.from({ length: 6 }, (_, i) => { const h = new THREE.Mesh(gH, mH); h.userData.f = i / 6; cena.add(marcar(h, "hemacia")); return h; });
    return {
      animar(dt, passo, t) {
        const lento = passo >= 3 ? 0.45 : 1;
        flui.forEach((o) => { const b = o.userData.b; b.f = (b.f + dt * b.v * lento) % 1; o.position.set(-C / 2 + b.f * C, b.y, b.z); o.rotation.x += dt * 0.4 * b.g * 0.3; });
        tampa.visible = passo < 3; tec.visible = passo === 1 || passo === 2; rO.visible = passo === 1;
        o2.forEach((m) => { m.visible = passo === 1; const f = (m.userData.f + t * 0.13) % 1; m.position.set(m.userData.x, -0.4 - f * 2.4, 0.5 + 0.7 * Math.sin(Math.PI * f)); });
        dia.visible = passo === 2;
        if (passo === 2) { const f = (t % 9) / 9; const s = suave(limitar(f / 0.3)), d = suave(limitar((f - 0.3) / 0.3)), v = suave(limitar((f - 0.6) / 0.3)); dia.position.set(-2.6 + 2.3 * s + 1.8 * v, -0.6 - 1.55 * d - 0.6 * v, 0.55 + 0.5 * v); const ap = Math.sin(Math.PI * d); dia.scale.set(1 - 0.5 * ap, 1 + 0.5 * ap, 1 - 0.4 * ap); bact.forEach((b, i) => { b.visible = f < 0.9 || i > 2; b.rotation.z += dt; }); } else bact.forEach((b) => (b.visible = false));
        const st = passo === 3 ? limitar((t - 0.8) / 4) : 1;
        tam.forEach((p, i) => { p.visible = passo >= 3; const s = suave(limitar(st * 34 - i)); p.position.set(p.userData.o.x - 2.5 * (1 - s), p.userData.o.y + 1.2 * (1 - s), p.userData.o.z); p.scale.set(s + 0.001, 0.6 * s + 0.001, s + 0.001); });
        sai.forEach((h, i) => { h.visible = passo === 3 && t < 4; const f = (h.userData.f + t * 0.4) % 1; h.position.set((ale(i, 21) - 0.5) * 0.8, -R - f * 1.4, 0.3); h.rotation.x = t + i; });
        fib.forEach((f, i) => { f.visible = passo === 4 && t * 9 > i; }); presas.forEach((h, i) => (h.visible = passo === 4 && t > 1 + i * 0.4));
        rot[0].visible = passo === 3 && t > 4; rot[1].visible = passo === 4 && t > 3;
      },
    };
  },
});
