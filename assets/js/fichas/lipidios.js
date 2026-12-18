// Ficha interativa: montagem de um triglicerídeo, ácido graxo insaturado, fosfolipídio e bicamada
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  glicerol: { nome: "Glicerol", curto: "Glicerol", texto: "Álcool com três carbonos. Cada um pode se ligar a um ácido graxo." },
  acido: { nome: "Ácido graxo", curto: "Ácidos graxos", texto: "Longa cadeia de carbono, apolar (hidrofóbica). Saturado: só ligações simples, cadeia reta." },
  insaturado: { nome: "Ácido graxo insaturado", texto: "Tem ligação dupla entre carbonos, que dobra a cadeia. Predomina nos óleos, líquidos à temperatura ambiente." },
  fosfato: { nome: "Grupo fosfato", texto: "Cabeça polar e hidrofílica do fosfolipídio, que se volta para a água." },
  agua: { nome: "Água liberada", texto: "Cada ligação éster entre o glicerol e um ácido graxo libera uma molécula de água (desidratação)." },
  bicamada: { nome: "Bicamada de fosfolipídios", texto: "As cabeças ficam voltadas para a água de fora e de dentro da célula; as caudas ficam escondidas no meio. É a base da membrana plasmática." },
};

const PASSOS = [
  { titulo: "Lipídios em 3D", texto: "Um glicerol e três ácidos graxos. Gire, aproxime e toque nas partes.", cam: [0, 1, 11], olhar: [1.5, 0, 0] },
  { titulo: "1. Montando o triglicerídeo", texto: "Cada ácido graxo se liga a um carbono do glicerol por uma ligação éster. Cada ligação libera uma molécula de água: é uma síntese por desidratação.", cam: [0, 1, 10], olhar: [1.5, 0, 0] },
  { titulo: "2. Triglicerídeo pronto", texto: "Glicerol + 3 ácidos graxos = triglicerídeo, o principal lipídio de reserva (gorduras e óleos). A hidrólise, feita pelas lipases, faz o caminho de volta.", cam: [2, 1, 8], olhar: [1.5, 0, 0] },
  { titulo: "3. Saturado e insaturado", texto: "Um ácido graxo insaturado tem uma ligação dupla que dobra a cadeia (laranja). Cadeias dobradas se encaixam menos: por isso os óleos, ricos em insaturados, são líquidos.", cam: [2, 1.5, 10], olhar: [1.8, 0.6, 0] },
  { titulo: "4. Fosfolipídio", texto: "Troque um ácido graxo por um grupo fosfato: nasce um fosfolipídio, com cabeça hidrofílica (fosfato) e duas caudas hidrofóbicas.", cam: [0, 1, 8], olhar: [0.5, 0, 0] },
  { titulo: "5. A bicamada", texto: "Na água, os fosfolipídios se organizam em duas camadas: cabeças para fora, em contato com a água, e caudas para dentro. É assim que se forma a membrana das células.", cam: [0, 7, 16], olhar: [0, -6, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["glicerol", "acido", "fosfato"],
  passos: PASSOS,
  rotuloComecar: "Montar ›",
  distMin: 3, distMax: 34,
  construir({ THREE, cena, mat, marcar }) {
    const matGli = mat(CORES.roxo), matAc = mat(0xf2c94c), matIns = mat(CORES.laranja), matF = mat(CORES.menta, { emissive: 0x1f6b55 });
    const matOW = mat(0x4aa3ff), matH = mat(0xf4f4ff);

    function cadeia(parte, m, n = 8, dobra = -1) {
      const g = new THREE.Group();
      let p = new THREE.Vector3(0, 0, 0), dir = new THREE.Vector3(1, 0, 0);
      for (let i = 0; i < n; i++) {
        if (i === dobra) dir.applyAxisAngle(new THREE.Vector3(0, 0, 1), 0.45);
        const zig = new THREE.Vector3(0, i % 2 ? 0.18 : -0.18, 0);
        const q = p.clone().add(dir.clone().multiplyScalar(0.42)).add(zig).sub(new THREE.Vector3(0, i % 2 ? -0.18 : 0.18, 0).multiplyScalar(i ? 1 : 0.5));
        g.add(marcar(tubo(p.toArray(), q.toArray(), 0.08, i >= dobra && dobra >= 0 ? matIns : m), parte));
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), i >= dobra && dobra >= 0 ? matIns : m);
        s.position.copy(q); g.add(marcar(s, parte));
        p = q;
      }
      return g;
    }
    function agua() {
      const g = new THREE.Group();
      g.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), matOW), "agua"));
      for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), matH); h.position.set(0.2 * s, -0.16, 0); g.add(marcar(h, "agua")); }
      return g;
    }

    // ---- triglicerídeo ----
    const tri = new THREE.Group();
    cena.add(tri);
    const gli = new THREE.Group();
    gli.add(marcar(tubo([0, -1.3, 0], [0, 1.3, 0], 0.16, matGli), "glicerol"));
    [-1.2, 0, 1.2].forEach((y) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), matGli); s.position.set(0, y, 0); gli.add(marcar(s, "glicerol")); });
    tri.add(gli);
    const acidos = [-1.2, 0, 1.2].map((y, i) => {
      const c = cadeia("acido", matAc, 9);
      c.userData.y = y;
      tri.add(c);
      return c;
    });
    const insat = cadeia("insaturado", matAc, 9, 4);
    insat.position.set(0.35, 1.2, 0);
    tri.add(insat);
    const aguas = [-1.2, 0, 1.2].map(() => { const a = agua(); tri.add(a); return a; });
    const fosfato = new THREE.Group();
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), matF);
    bola.position.set(-0.75, 1.2, 0);
    fosfato.add(marcar(bola, "fosfato"), marcar(tubo([-0.4, 1.2, 0], [0, 1.2, 0], 0.08, matF), "fosfato"));
    tri.add(fosfato);
    const rotP = rotulo("P", { cor: "#1C8D70", altura: 0.36 }); rotP.position.set(-0.75, 1.95, 0); tri.add(rotP);
    const rotTri = rotulo("triglicerídeo", { cor: "#3815E8", altura: 0.4 }); rotTri.position.set(1.8, 2.3, 0); tri.add(rotTri);
    const rotHidro = rotulo("cabeça hidrofílica", { cor: "#1C8D70", altura: 0.32 }); rotHidro.position.set(-0.9, 2.5, 0); tri.add(rotHidro);
    const rotFobo = rotulo("caudas hidrofóbicas", { cor: "#B8860B", altura: 0.32 }); rotFobo.position.set(2.2, -1.9, 0); tri.add(rotFobo);

    // ---- bicamada (y = −6) ----
    const bi = new THREE.Group();
    bi.position.y = -6;
    cena.add(bi);
    const matCab = mat(CORES.menta, { emissive: 0x0f3b2f }), matCau = mat(0xf2c94c);
    for (let x = -5; x <= 5; x++) for (let z = -2; z <= 2; z++) for (const lado of [1, -1]) {
      const cab = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), matCab);
      cab.position.set(x * 0.8, lado * 1.9, z * 0.8);
      bi.add(marcar(cab, "bicamada"));
      for (const dx of [-0.12, 0.12]) bi.add(marcar(tubo([x * 0.8 + dx, lado * 1.6, z * 0.8], [x * 0.8 + dx, lado * 0.15, z * 0.8], 0.06, matCau), "bicamada"));
    }
    const rotFora = rotulo("água (meio externo)", { cor: "#4AA3FF", altura: 0.5 }); rotFora.position.set(0, 3.2, 0); bi.add(rotFora);
    const rotDentro = rotulo("água (citoplasma)", { cor: "#4AA3FF", altura: 0.5 }); rotDentro.position.set(0, -3.2, 0); bi.add(rotDentro);

    return {
      animar(dt, passo, t, k) {
        tri.visible = passo <= 4;
        // aproximação dos ácidos graxos (0 longe, 1 ligados)
        const j = passo === 0 ? 0 : passo === 1 ? suave(limitar(t / 2)) : 1;
        acidos.forEach((c, i) => {
          c.position.set(0.35 + (1 - j) * 2.5, c.userData.y, 0);
          c.visible = !(i === 2 && passo >= 3);
        });
        insat.visible = passo === 3;
        aguas.forEach((a, i) => {
          const s = passo === 1 ? suave(limitar((t - 1.6 - i * 0.2) / 1.5)) : 0;
          a.visible = passo === 1 && s > 0.01;
          a.position.set(0.5 + s * 0.6, [-1.2, 0, 1.2][i] + 0.3 + s * 1.2, 0.6 + s);
        });
        const f = passo === 4 ? suave(limitar(t / 1.2)) : 0;
        fosfato.visible = rotP.visible = rotHidro.visible = rotFobo.visible = passo === 4;
        fosfato.scale.setScalar(Math.max(0.001, f));
        if (passo === 4) acidos[2].visible = false;
        rotTri.visible = passo === 2;
        bi.visible = passo === 5;
        if (passo === 5) bi.rotation.y = Math.sin(t * 0.3) * 0.4;
      },
    };
  },
});
