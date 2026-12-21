// Ficha interativa: lipossomo levando remédio até a célula-alvo
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  bicamada: { nome: "Bicamada de fosfolipídios", curto: "Bicamada", texto: "Parede do lipossomo, com a mesma organização da membrana das células. As cabeças ficam voltadas para a água; as caudas, para dentro." },
  remedio: { nome: "Remédio", texto: "Substância solúvel em água, guardada no centro do lipossomo." },
  apolar: { nome: "Remédio solúvel em gordura", curto: "Remédio apolar", texto: "Fica no meio da bicamada, entre as caudas dos fosfolipídios." },
  ligante: { nome: "Molécula de reconhecimento", curto: "Reconhecimento", texto: "Encaixa em receptores da célula-alvo. Nem todo nanocarregador tem." },
  hemacia: { nome: "Hemácia", texto: "Tem cerca de 7.000 nm. Um lipossomo costuma ter perto de 100 nm. Aqui os tamanhos estão fora de escala." },
  alvo: { nome: "Célula-alvo", texto: "Célula que precisa receber o remédio, como a de um tumor." },
  receptor: { nome: "Receptor", texto: "Proteína da membrana que reconhece a molécula da superfície do lipossomo." },
};

const PASSOS = [
  { titulo: "Remédio em um nanocarregador", texto: "Um lipossomo cortado ao meio para mostrar o remédio. Gire e toque em cada parte. Tamanhos fora de escala.", cam: [2.2, 1.6, 6.8], olhar: [0, 0, 0] },
  { titulo: "1. Uma membrana artificial", texto: "Cabeças em contato com a água, caudas escondidas. O remédio solúvel em água vai no centro; o solúvel em gordura, entre as caudas.", cam: [0.6, 0.4, 4.6], olhar: [0, 0, 0] },
  { titulo: "2. A viagem pelo sangue", texto: "O lipossomo circula entre as hemácias. O remédio está protegido e quase não age no caminho.", cam: [0, 1.6, 9], olhar: [0, 0, 0] },
  { titulo: "3. Endocitose", texto: "Na célula-alvo, a partícula se liga aos receptores. A membrana a envolve e forma uma vesícula.", cam: [0, 0.8, 8.5], olhar: [0.2, 0, 0] },
  { titulo: "4. O remédio é liberado", texto: "Dentro da célula, o lipossomo se desfaz e solta o remédio onde interessa, com menos efeito no resto do corpo.", cam: [1.6, 0.8, 8], olhar: [1.4, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["bicamada", "remedio", "apolar", "ligante", "hemacia", "alvo", "receptor"],
  passos: PASSOS,
  rotuloComecar: "Abrir o lipossomo ›",
  distMin: 2.2, distMax: 26,
  envolventes: ["alvo"],
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z = 0, alt = 0.3) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const esfera = (n, r) => Array.from({ length: n }, (_, i) => { const y = 1 - ((i + 0.5) / n) * 2, q = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * q * r, y * r, Math.sin(a) * q * r); });
    const Y = new THREE.Vector3(0, 1, 0);

    // ===== lipossomo: `corte` retira o quarto da frente
    function lipo(corte) {
      const g = new THREE.Group();
      const some = (p) => corte && p.x > 0.02 && p.z > 0.02;
      const inst = (pts, geo, cor, chave) => { const m = new THREE.InstancedMesh(geo, mat(cor), pts.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), um = new THREE.Vector3(1, 1, 1); pts.forEach((p, i) => { q.setFromUnitVectors(Y, p.clone().normalize()); M.compose(p, q, um); m.setMatrixAt(i, M); }); g.add(marcar(m, chave)); return m; };
      const cab = new THREE.SphereGeometry(0.1, 10, 8), cauda = new THREE.CylinderGeometry(0.035, 0.035, 0.26, 6);
      inst(esfera(420, 1.6).filter((p) => !some(p)), cab, 0x3815e8, "bicamada");
      inst(esfera(420, 1.4).filter((p) => !some(p)), cauda, 0xffc93c, "bicamada");
      inst(esfera(240, 1.12).filter((p) => !some(p)), cauda, 0xffc93c, "bicamada");
      inst(esfera(240, 0.92).filter((p) => !some(p)), cab, 0x3815e8, "bicamada");
      inst(esfera(26, 1.26).filter((p) => !some(p)), new THREE.IcosahedronGeometry(0.1), 0xd8283a, "apolar");
      const rem = Array.from({ length: 30 }, (_, i) => { const a = i * 2.4, r = 0.62 * Math.cbrt((i + 1) / 30), y = Math.cos(i * 1.7) * r; const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), mat(0x3effb6)); m.userData.p0 = new THREE.Vector3(Math.cos(a) * r * 0.9, y, Math.sin(a) * r * 0.9); m.position.copy(m.userData.p0); g.add(marcar(m, "remedio")); return m; });
      esfera(14, 1.6).filter((p) => !some(p)).forEach((p) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 6), mat(0xe07a00)); const d = p.clone().normalize(); h.position.copy(d.clone().multiplyScalar(1.82)); h.quaternion.setFromUnitVectors(Y, d); g.add(marcar(h, "ligante")); const b = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.03, 8, 14, Math.PI), mat(0xe07a00)); b.position.copy(d.multiplyScalar(2.05)); b.quaternion.copy(h.quaternion); b.rotateX(Math.PI); g.add(marcar(b, "ligante")); });
      g.userData.rem = rem; cena.add(g); return g;
    }
    const aberto = lipo(true), fechado = lipo(false);
    const rA = [R("bicamada", "#3815E8", -2.1, 1.5), R("remédio", "#0D8A63", 1.5, 0.05, 1.5), R("reconhecimento", "#E07A00", 1.9, 2.1)];

    // ===== vaso com hemácias
    const vaso = new THREE.Group(); cena.add(vaso);
    const par = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 16, 40, 1, true, Math.PI * 0.5, Math.PI), mat(0xf0a0a8, { side: THREE.DoubleSide, transparent: true, opacity: 0.55 })); par.rotation.z = Math.PI / 2; vaso.add(par);
    const perfil = [[0, 0.1], [0.25, 0.12], [0.5, 0.24], [0.72, 0.24], [0.85, 0.1], [0.85, -0.1], [0.72, -0.24], [0.5, -0.24], [0.25, -0.12], [0, -0.1]].map(([x, y]) => new THREE.Vector2(x, y));
    const geoH = new THREE.LatheGeometry(perfil, 28);
    const hem = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(geoH, mat(0xd8283a, { side: THREE.DoubleSide })); m.userData = { f: i / 9, y: Math.sin(i * 2.3) * 1.25, z: -0.9 + Math.cos(i * 1.9) * 0.8 }; vaso.add(marcar(m, "hemacia")); return m; });
    const rV = R("lipossomo", "#3815E8", 0, 1.3, 1), rH = R("hemácias", "#D8283A", -2.6, 2.6);

    // ===== célula-alvo (membrana com invaginação aproximada por esfera que se afasta)
    const alvo = new THREE.Group(); cena.add(alvo); alvo.position.set(3, 0, 0);
    const cel = new THREE.Mesh(new THREE.SphereGeometry(2.4, 48, 36), mat(0xf2a7c3, { transparent: true, opacity: 0.35, depthWrite: false })); alvo.add(marcar(cel, "alvo"));
    const base = cel.geometry.attributes.position.array.slice();
    const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.75, 28, 20), mat(0x8a3fb0)); nuc.position.set(1, -0.4, 0); alvo.add(marcar(nuc, "alvo"));
    const recs = Array.from({ length: 22 }, (_, i) => { const a = Math.PI + (((i % 7) - 3) / 3) * 0.75, b = (Math.floor(i / 7) - 1) * 0.4; const d = new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.04, 0.28, 8), mat(0x1c8d70)); m.userData.d = d; m.quaternion.setFromUnitVectors(Y, d); alvo.add(marcar(m, "receptor")); return m; });
    const ves = new THREE.Mesh(new THREE.SphereGeometry(0.98, 28, 20), mat(0xf2a7c3, { transparent: true, opacity: 0.4, depthWrite: false })); cena.add(marcar(ves, "alvo"));
    const rC = R("célula-alvo", "#C2417A", 3.4, 2.75), rR = R("receptores", "#1C8D70", 0.4, 2.2), rVe = R("vesícula", "#C2417A", 1.8, 1.35, 1), rL = R("remédio liberado", "#0D8A63", 2.6, -2.75);

    function deforma(prof, x) { // afunda a membrana em volta da partícula
      const p = cel.geometry.attributes.position, a = p.array;
      for (let i = 0; i < a.length; i += 3) {
        const X = base[i], Yy = base[i + 1], Z = base[i + 2], r = Math.hypot(Yy, Z);
        let nx = X;
        if (X < 0 && r < 1.35 && prof > 0) nx = Math.max(X, X + prof * Math.pow(Math.cos((Math.min(r, 1.35) / 1.35) * Math.PI / 2), 0.6));
        a[i] = nx;
      }
      p.needsUpdate = true; cel.geometry.computeVertexNormals();
    }
    let ultimaProf = -1;

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        aberto.visible = passo <= 1; aberto.rotation.y = passo === 0 ? Math.sin(T * 0.5) * 0.3 : -0.15;
        aberto.userData.rem.forEach((m, i) => { m.position.y = m.userData.p0.y + Math.sin(T * 2 + i) * 0.04; m.rotation.y = T + i; });
        rA.forEach((r) => (r.visible = passo <= 1));

        vaso.visible = passo === 2; rV.visible = rH.visible = passo === 2;
        hem.forEach((m, i) => { const u = (m.userData.f + T * 0.09) % 1; m.position.set(-7 + u * 14, m.userData.y, m.userData.z); m.rotation.set(T * 0.5 + i, T * 0.3, i); });

        fechado.visible = passo >= 2;
        const chega = passo === 3 ? suave(limitar(T / 1.4)) : 1;
        const entra = passo === 3 ? suave(limitar((T - 1.6) / 2.4)) : passo > 3 ? 1 : 0;
        const abre = passo === 4 ? suave(limitar((T - 0.8) / 2.6)) : 0;
        const px = passo === 2 ? Math.sin(T * 0.6) * 0.5 : -3.4 + chega * 2.0 + entra * 3.2 + abre * 0.9;
        fechado.position.set(px, passo === 2 ? Math.sin(T * 1.3) * 0.25 : entra * 0.35, passo === 2 ? 0.7 : 0);
        fechado.scale.setScalar(0.42); fechado.rotation.y = T * 0.3;
        // no passo 4 a bicamada some e o remédio se espalha
        fechado.children.forEach((c) => { const p = c.userData.parte; if (p !== "remedio") { c.scale.setScalar(1); c.visible = abre < 0.55; if (c.isInstancedMesh) c.scale.setScalar(1 + abre * 0.5); } });
        fechado.userData.rem.forEach((m, i) => { m.position.copy(m.userData.p0).multiplyScalar(1 + abre * 4); m.rotation.y = T + i; m.scale.setScalar(1 + abre * 1.2); });

        const c = passo >= 3; alvo.visible = c; rC.visible = c; rR.visible = passo === 3 && T < 3;
        const prof = passo === 3 ? Math.sin(limitar((T - 1.4) / 2.4) * Math.PI) * 1.9 : 0;
        if (c && Math.abs(prof - ultimaProf) > 0.002) { deforma(prof); ultimaProf = prof; }
        recs.forEach((m) => m.position.copy(m.userData.d).multiplyScalar(2.5));
        recs.forEach((m) => (m.visible = prof < 0.2 || Math.hypot(m.position.y, m.position.z) > 1.3));
        const vs = passo === 3 ? limitar((T - 3) / 0.8) : 1 - limitar(abre * 2);
        ves.visible = c && vs > 0.02; ves.position.copy(fechado.position); ves.scale.setScalar(Math.max(0.01, vs));
        rVe.visible = passo === 3 && T > 4; rL.visible = passo === 4 && T > 2.4;
      },
    };
  },
});
