// Ficha interativa: hemácias dos grupos A, B, AB e O, anticorpos e aglutinação
import { iniciarFicha, CORES, suave } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  ha: { nome: "Hemácia do grupo A", curto: "Grupo A", texto: "Tem o antígeno A (triângulos verdes) na membrana. No plasma, tem anticorpos anti-B. Genótipo IAIA ou IAi." },
  hb: { nome: "Hemácia do grupo B", curto: "Grupo B", texto: "Tem o antígeno B (cubos laranja). No plasma, anti-A. Genótipo IBIB ou IBi." },
  hab: { nome: "Hemácia do grupo AB", curto: "Grupo AB", texto: "Tem os antígenos A e B (codominância). Não tem anti-A nem anti-B: é o receptor universal." },
  ho: { nome: "Hemácia do grupo O", curto: "Grupo O", texto: "Não tem antígenos A nem B. Tem anti-A e anti-B no plasma. Genótipo ii: é o doador universal." },
  antia: { nome: "Anticorpo anti-A", texto: "Aglutinina do plasma em forma de Y. Liga-se ao antígeno A e junta as hemácias que o têm." },
};

const PASSOS = [
  { titulo: "Quatro grupos sanguíneos", texto: "As hemácias dos grupos A, B, AB e O. Toque em cada uma para ver seus antígenos e anticorpos.", cam: [0, 4, 11], olhar: [0, 0.8, 0] },
  { titulo: "1. Antígenos na membrana", texto: "Os aglutinogênios (antígenos) ficam na membrana das hemácias: A são os triângulos verdes e B, os cubos laranja.", cam: [-2.5, 2.4, 5.5], olhar: [-1.6, 1, 0] },
  { titulo: "2. Anticorpos no plasma", texto: "As aglutininas (anticorpos) ficam no plasma. Uma pessoa nunca tem o anticorpo contra o próprio antígeno.", cam: [0, 3.5, 8], olhar: [0, 2.6, 0] },
  { titulo: "3. Aglutinação", texto: "Se sangue A chega a quem tem anti-A (grupos B e O), os anticorpos ligam as hemácias umas às outras e elas aglutinam. Isso pode ser fatal numa transfusão.", cam: [0, 2.6, 10], olhar: [0, 0.8, 1.5] },
  { titulo: "4. Doador e receptor universal", texto: "O grupo O não tem antígenos: suas hemácias não são aglutinadas (doador universal). O grupo AB não tem anticorpos: não aglutina nenhuma hemácia do sistema ABO (receptor universal).", cam: [0, 4, 11], olhar: [0, 0.8, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["ha", "hb", "hab", "ho", "antia"],
  passos: PASSOS,
  rotuloComecar: "Ver os grupos ›",
  distMin: 3, distMax: 22,
  construir({ THREE, cena, mat, marcar }) {
    const VERM = 0xd8343f;
    const formaHemacia = () => {
      // disco bicôncavo: perfil girado
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const r = (i / 24) * 1;
        const h = 0.18 + 0.32 * Math.pow(r, 2) * Math.sqrt(Math.max(0, 1 - r * r)) * 1.6;
        pts.push(new THREE.Vector2(r, h));
      }
      for (let i = 24; i >= 0; i--) pts.push(new THREE.Vector2((i / 24) * 1, -pts[i].y));
      return new THREE.LatheGeometry(pts, 48);
    };
    const geoH = formaHemacia();
    const geoA = new THREE.ConeGeometry(0.09, 0.18, 3);
    const geoB = new THREE.BoxGeometry(0.13, 0.13, 0.13);
    const hemacia = (parte, a, b) => {
      const g = new THREE.Group();
      const corpo = new THREE.Mesh(geoH, mat(VERM, { roughness: 0.5 }));
      corpo.rotation.x = Math.PI / 2;
      g.add(corpo);
      const n = 14;
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2;
        const tipo = a && b ? (i % 2 ? "A" : "B") : a ? "A" : b ? "B" : null;
        if (!tipo) continue;
        const m = new THREE.Mesh(tipo === "A" ? geoA : geoB, mat(tipo === "A" ? CORES.verde : CORES.laranja));
        m.position.set(Math.cos(ang) * 1.05, Math.sin(ang) * 1.05, 0);
        m.rotation.z = ang - Math.PI / 2;
        g.add(m);
      }
      return marcar(g, parte);
    };
    const anticorpo = (cor, parte) => {
      const g = new THREE.Group();
      const m = mat(cor);
      const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 8), m); haste.position.y = -0.16; g.add(haste);
      for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), m); b.position.set(s * 0.1, 0.12, 0); b.rotation.z = -s * 0.65; g.add(b); }
      return marcar(g, parte);
    };

    const grupos = [["ha", true, false, "A", -4.2], ["hb", false, true, "B", -1.4], ["hab", true, true, "AB", 1.4], ["ho", false, false, "O", 4.2]];
    const cel = grupos.map(([id, a, b, nome, x]) => {
      const h = hemacia(id, a, b);
      h.position.set(x, 1, 0);
      cena.add(h);
      const r = rotulo(`Grupo ${nome}`, { altura: 0.4 }); r.position.set(x, 2.5, 0); cena.add(r);
      return { h, x, id, r };
    });

    // anticorpos flutuando (anti-A roxo, anti-B verde-escuro) acima dos grupos que os têm
    const flutuantes = [];
    const plasma = { ha: ["B"], hb: ["A"], hab: [], ho: ["A", "B"] };
    grupos.forEach(([id, , , , x]) => plasma[id].forEach((t, j) => {
      for (let k = 0; k < 2; k++) {
        const ac = anticorpo(t === "A" ? CORES.roxo : 0x0d5a47, t === "A" ? "antia" : "antia");
        ac.userData.base = new THREE.Vector3(x - 0.5 + j * 0.6 + k * 0.35, 3.1 + k * 0.25, 0);
        ac.position.copy(ac.userData.base);
        cena.add(ac);
        flutuantes.push(ac);
      }
      const r = rotulo(`anti-${t}`, { cor: t === "A" ? "#3815E8" : "#1C8D70", altura: 0.28 });
      r.position.set(x - 0.4 + j * 0.8, 3.75, 0); cena.add(r); flutuantes.push(r);
    }));
    PARTES.antia.texto += " O anti-B (verde-escuro) faz o mesmo com o antígeno B.";

    // cena da aglutinação: hemácias A extras que se juntam
    const extras = [];
    for (let i = 0; i < 4; i++) {
      const h = hemacia("ha", true, false);
      h.scale.setScalar(0.6);
      h.userData.solta = new THREE.Vector3(-2.4 + i * 1.6, 0.6, 3);
      h.userData.junta = new THREE.Vector3(-0.48 + (i % 2) * 0.96, 0.15 + Math.floor(i / 2) * 0.96, 3);
      h.position.copy(h.userData.solta);
      h.visible = false;
      cena.add(h);
      extras.push(h);
    }
    const pontes = [];
    for (let i = 0; i < 4; i++) { const a = anticorpo(CORES.roxo, "antia"); a.scale.setScalar(1.2); a.visible = false; cena.add(a); pontes.push(a); }

    return {
      animar(dt, passo, t, k) {
        cel.forEach(({ h }, i) => { h.rotation.y = Math.sin(t * 0.6 + i) * 0.35; h.visible = passo !== 3; cel[i].r.visible = passo !== 3; });
        flutuantes.forEach((o, i) => {
          if (o.userData.base) o.position.y = o.userData.base.y + Math.sin(t * 2 + i) * 0.06;
          o.visible = passo !== 1 && passo !== 3;
        });
        const ag = passo === 3;
        const f = ag ? suave(Math.min(1, t / 1.6)) : 0;
        extras.forEach((h) => { h.visible = ag; h.position.lerpVectors(h.userData.solta, h.userData.junta, f); });
        const pos = [[0, 0.15], [0, 1.11], [0.48, 0.63], [-0.48, 0.63]];
        pontes.forEach((a, i) => { a.visible = ag && f > 0.8; a.position.set(pos[i][0], pos[i][1], 3.25); a.rotation.z = i * 1.3; });
        // passo 4: O e AB em destaque
        cel.forEach(({ h, id }) => {
          const destaque = passo === 4 && (id === "ho" || id === "hab");
          const s = passo === 3 ? 0.55 : passo === 4 && !destaque ? 0.75 : 1;
          h.scale.setScalar(h.scale.x + (s - h.scale.x) * k);
        });
      },
    };
  },
});
