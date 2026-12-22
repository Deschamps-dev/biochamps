// Ficha interativa: homologia dos membros anteriores (ser humano, morcego, baleia, cavalo)
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  umero: { nome: "Úmero", texto: "Um único osso, do ombro ao cotovelo, em todos os quatro. Na baleia ele é curto e fica dentro do corpo." },
  radio: { nome: "Rádio", texto: "Um dos dois ossos entre o cotovelo e o punho. No cavalo e no morcego, é ele que sustenta quase todo o peso." },
  ulna: { nome: "Ulna", texto: "O outro osso do antebraço. É fina no morcego e, no cavalo, está reduzida e fundida ao rádio." },
  carpos: { nome: "Carpos", texto: "Ossinhos do punho. No cavalo, ficam no que muita gente chama de joelho da pata da frente." },
  metacarpos: { nome: "Metacarpos", texto: "Ossos da palma da mão. No cavalo só o do dedo central é bem desenvolvido." },
  falanges: { nome: "Falanges", texto: "Ossos dos dedos. Muito longas no morcego, numerosas na baleia, e um único dedo no cavalo." },
};
const PASSOS = [
  { titulo: "Os mesmos ossos, quatro funções", texto: "Braço humano, asa de morcego, nadadeira de baleia e pata de cavalo. Cores iguais mostram ossos correspondentes. Tamanhos fora de escala.", cam: [0, 0.3, 11.5], olhar: [0, -0.2, 0] },
  { titulo: "1. Ser humano: agarrar", texto: "Um osso no braço, dois no antebraço, os do punho, os da palma e cinco dedos. O polegar se opõe aos outros.", cam: [-4.4, 0.3, 7], olhar: [-4.4, 0.2, 0] },
  { titulo: "2. Morcego: voar", texto: "Os mesmos ossos, com quatro dedos muito longos que esticam a membrana da asa. O polegar ficou pequeno e livre.", cam: [-1.3, 0.3, 7.2], olhar: [-1.3, 0.2, 0] },
  { titulo: "3. Baleia: nadar", texto: "Ossos do braço curtos e largos. Os dedos têm mais falanges que os nossos e ficam dentro da nadadeira.", cam: [2.3, 0.4, 6.6], olhar: [2.3, 0.4, 0] },
  { titulo: "4. Cavalo: correr", texto: "Um só dedo toca o chão, protegido pelo casco. Dos dedos vizinhos restam só dois ossinhos finos.", cam: [4.8, 0.3, 7.2], olhar: [4.8, 0.2, 0] },
  { titulo: "5. Um padrão, muitas formas", texto: "Mude as proporções dos mesmos ossos e um membro vira o outro. A melhor explicação é um ancestral comum: isso é homologia.", cam: [0, 0.3, 7.8], olhar: [0, 0.2, 0] },
];
const COR = { umero: 0x3815e8, radio: 0xe07a00, ulna: 0xffc93c, carpos: 0xd8283a, metacarpos: 0x1c8d70, falanges: 0x3effb6 };

// comprimento e raio de cada osso; dedos: [ângulo, metacarpo, 5 falanges, raio]
const z5 = [0, 0, 0, 0, 0];
const ANIMAIS = [
  { nome: "ser humano", um: [1.35, 0.11], an: [1.15, 0.075, 0.065, 1], cotovelo: 0.12, carpo: 0.2, topo: 2, dedos: [[-0.75, 0.28, [0.2, 0.15, 0, 0, 0], 0.045], [-0.2, 0.42, [0.24, 0.16, 0.11, 0, 0], 0.045], [0, 0.42, [0.27, 0.18, 0.12, 0, 0], 0.045], [0.18, 0.39, [0.25, 0.17, 0.12, 0, 0], 0.045], [0.38, 0.35, [0.19, 0.12, 0.1, 0, 0], 0.045]] },
  { nome: "morcego", um: [0.8, 0.07], an: [1.05, 0.06, 0.022, 0.7], cotovelo: 0.5, carpo: 0.11, topo: 1.9, dedos: [[-1.5, 0.1, [0.14, 0.08, 0, 0, 0], 0.025], [-0.42, 1.0, [0.28, 0.12, 0, 0, 0], 0.024], [-0.2, 1.05, [0.42, 0.5, 0.24, 0, 0], 0.024], [0.38, 0.98, [0.36, 0.38, 0, 0, 0], 0.024], [0.95, 0.92, [0.32, 0.32, 0, 0, 0], 0.024]] },
  { nome: "baleia", um: [0.6, 0.19], an: [0.62, 0.14, 0.11, 0.95], cotovelo: 0.1, carpo: 0.28, topo: 1.6, dedos: [[-0.5, 0.2, [0.14, 0.09, 0, 0, 0], 0.07], [-0.24, 0.3, [0.25, 0.22, 0.19, 0.15, 0.1], 0.075], [-0.02, 0.3, [0.26, 0.23, 0.19, 0.15, 0.1], 0.075], [0.2, 0.26, [0.2, 0.16, 0.12, 0, 0], 0.07], [0.45, 0.2, [0.15, 0.1, 0, 0, 0], 0.065]] },
  { nome: "cavalo", um: [0.85, 0.15], an: [1.2, 0.13, 0.05, 0.45], cotovelo: 0.3, carpo: 0.2, topo: 2, dedos: [[-0.1, 0, z5, 0.01], [-0.06, 0.6, z5, 0.03], [0, 1.05, [0.34, 0.2, 0.2, 0, 0], 0.11], [0.06, 0.6, z5, 0.03], [0.1, 0, z5, 0.01]] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["umero", "radio", "ulna", "carpos", "metacarpos", "falanges"],
  passos: PASSOS,
  rotuloComecar: "Comparar ›",
  distMin: 2.5, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), Y = V(0, 1);
    const R = (t, cor, x, y, z = 0, alt = 0.32) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const geoC = new THREE.CylinderGeometry(0.82, 0.82, 1, 14), geoE = new THREE.SphereGeometry(1, 14, 10);

    function membro() {
      const g = new THREE.Group(); cena.add(g);
      const osso = (chave) => { const o = new THREE.Group(), m = mat(COR[chave]); const c = new THREE.Mesh(geoC, m), a = new THREE.Mesh(geoE, m), b = new THREE.Mesh(geoE, m); o.add(c, a, b); g.add(marcar(o, chave)); return { o, c, a, b }; };
      const por = (s, p, q, r) => { const d = q.clone().sub(p), l = d.length(); s.o.visible = l > 0.015; if (!s.o.visible) return; s.o.position.copy(p); s.o.quaternion.setFromUnitVectors(Y, d.normalize()); s.c.scale.set(r, l, r); s.c.position.y = l / 2; s.a.scale.setScalar(r * 1.22); s.b.scale.setScalar(r * 1.22); s.b.position.y = l; };
      const um = osso("umero"), ra = osso("radio"), ul = osso("ulna");
      const car = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(geoE, mat(COR.carpos)); g.add(marcar(m, "carpos")); return m; });
      const ded = Array.from({ length: 5 }, () => ({ mc: osso("metacarpos"), f: Array.from({ length: 5 }, () => osso("falanges")) }));
      // membrana da asa
      const mg = new THREE.BufferGeometry(); mg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3 * 3 * 8), 3));
      const memb = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ color: 0x8a5a7a, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); memb.frustumCulled = false; g.add(memb);
      const casco = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.27, 0.3, 24), mat(0x3a2a20)); g.add(casco);
      const pele = new THREE.Mesh(geoE, mat(0x5a7a9a, { transparent: true, opacity: 0.22, depthWrite: false })); g.add(pele);

      function forma(a, b, u) { // interpola entre dois animais
        const L = (x, y) => x + (y - x) * u, peso = (n) => (a.nome === n ? 1 - u : 0) + (b.nome === n ? u : 0);
        const cot = L(a.cotovelo, b.cotovelo), topo = V(0, L(a.topo, b.topo));
        const dir = (ang) => V(Math.sin(ang), -Math.cos(ang));
        const cv = topo.clone().addScaledVector(dir(-cot), L(a.um[0], b.um[0])); por(um, topo, cv, L(a.um[1], b.um[1]));
        const fd = dir(cot * 0.35), fl = L(a.an[0], b.an[0]), rr = L(a.an[1], b.an[1]), ru = L(a.an[2], b.an[2]);
        const lado = V(fd.y, -fd.x).multiplyScalar(-1), sep = rr + ru + 0.03, pu = cv.clone().addScaledVector(fd, fl);
        por(ra, cv.clone().addScaledVector(lado, -sep / 2).addScaledVector(fd, 0.08), pu.clone().addScaledVector(lado, -sep / 2), rr);
        por(ul, cv.clone().addScaledVector(lado, sep / 2), cv.clone().addScaledVector(lado, sep / 2).addScaledVector(fd, fl * L(a.an[3], b.an[3])), ru);
        const cr = L(a.carpo, b.carpo), ce = pu.clone().addScaledVector(fd, cr * 0.55);
        car.forEach((m, i) => { m.scale.setScalar(cr * 0.34); m.position.copy(ce).addScaledVector(lado, ((i % 3) - 1) * cr * 0.55).addScaledVector(fd, (Math.floor(i / 3) - 0.5) * cr * 0.55); });
        const pontas = [], base = cot * 0.35, punho = ce.clone().addScaledVector(fd, cr * 0.5);
        ded.forEach((d, i) => {
          const A = a.dedos[i], B = b.dedos[i], ang = base + L(A[0], B[0]), r = L(A[3], B[3]), dd = dir(ang);
          let p = punho.clone().addScaledVector(lado, (i - 2) * cr * 0.33); const mc = L(A[1], B[1]); let q = p.clone().addScaledVector(dd, mc);
          por(d.mc, p, q, r);
          d.f.forEach((f, j) => { p = q.clone(); q = p.clone().addScaledVector(dd, L(A[2][j], B[2][j])); por(f, p, q, r * (0.95 - j * 0.08)); });
          pontas.push(q);
        });
        const pw = peso("morcego"); memb.visible = pw > 0.02; memb.material.opacity = 0.4 * pw;
        if (memb.visible) {
          const corpo = topo.clone().add(V(0.9, -1.5)), P = memb.geometry.attributes.position.array, zf = (p) => [p.x, p.y, -0.04];
          [[punho, pontas[1], pontas[2]], [punho, pontas[2], pontas[3]], [punho, pontas[3], pontas[4]], [punho, pontas[4], cv], [cv, pontas[4], corpo], [cv, corpo, topo]].forEach((t, i) => t.forEach((p, j) => P.set(zf(p), (i * 3 + j) * 3)));
          memb.geometry.attributes.position.needsUpdate = true;
        }
        const pc = peso("cavalo"); casco.visible = pc > 0.05; casco.scale.setScalar(Math.max(0.01, pc)); casco.position.copy(pontas[2]).add(V(0, 0.08));
        const pb = peso("baleia"); pele.visible = pb > 0.05; pele.material.opacity = 0.24 * pb; pele.position.set(0.05, 0.02, 0); pele.scale.set(0.75, 1.75, 0.3);
      }
      return { g, forma };
    }
    const X = [-4.6, -1.7, 2.3, 4.8];
    const fixos = ANIMAIS.map((a, i) => { const m = membro(); m.forma(a, a, 0); m.g.position.set(X[i], 0, 0); return m; });
    const vivo = membro();
    const nomes = ANIMAIS.map((a, i) => R(a.nome, "#3815E8", X[i], 2.6));
    const nomesV = ANIMAIS.map((a) => R(a.nome, "#3815E8", 0, 2.7, 0, 0.4));
    const leg = [["úmero", "#3815E8", 1.35], ["rádio e ulna", "#B45F00", 0.05], ["carpos", "#D8283A", -0.72], ["metacarpos", "#1C8D70", -1.12], ["falanges", "#0D8A63", -1.65]].map(([t, c, y]) => R(t, c, -3.55, y, 0.2, 0.2));

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        fixos.forEach((m, i) => { m.g.visible = passo !== 5 && (passo === 0 || passo === i + 1); m.g.rotation.y = passo === 0 ? Math.sin(T * 0.6 + i) * 0.25 : Math.sin(T * 0.8) * 0.3; });
        nomes.forEach((r, i) => (r.visible = passo === 0 || passo === i + 1));
        leg.forEach((r) => (r.visible = passo === 1));
        vivo.g.visible = passo === 5;
        const ciclo = T / 2.6, i = Math.floor(ciclo) % 4, u = suave(limitar((ciclo % 1) * 2 - 0.7));
        if (passo === 5) { vivo.forma(ANIMAIS[i], ANIMAIS[(i + 1) % 4], u); vivo.g.rotation.y = Math.sin(T * 0.5) * 0.25; }
        nomesV.forEach((r, k) => (r.visible = passo === 5 && k === (u < 0.5 ? i : (i + 1) % 4)));
      },
    };
  },
});
