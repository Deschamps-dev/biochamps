// Ficha interativa: ameba (fagocitose), paramécio (cílios e vacúolo contrátil), tripanossomo (flagelo) e plasmódio nas hemácias
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  ameba: { nome: "Ameba (rizópode)", curto: "Ameba", texto: "Move-se e captura alimento com pseudópodes, projeções do citoplasma." },
  alimento: { nome: "Alimento", texto: "Bactérias, algas ou outros protozoários. Depois de englobado, fica num vacúolo digestivo." },
  paramecio: { nome: "Paramécio (ciliado)", curto: "Paramécio", texto: "Coberto de cílios que batem de forma coordenada e o fazem nadar." },
  vacuolo: { nome: "Vacúolo contrátil", texto: "Bombeia para fora a água que entra por osmose. Existe nos protozoários de água doce." },
  nucleo: { nome: "Núcleos", texto: "O paramécio tem um macronúcleo (comanda a célula) e um micronúcleo (reprodução e conjugação). A ameba tem um núcleo." },
  tripanossomo: { nome: "Tripanossomo (flagelado)", curto: "Tripanossomo", texto: "Trypanosoma cruzi, causador da doença de Chagas. Nada com um flagelo preso ao corpo por uma membrana ondulante." },
  plasmodio: { nome: "Plasmódio (esporozoário)", curto: "Plasmódio", texto: "Causador da malária. Não tem estrutura de locomoção. Vive dentro das hemácias, onde se divide." },
  hemacia: { nome: "Hemácia", texto: "Glóbulo vermelho do sangue. Quando os plasmódios se multiplicam dentro dela, ela se rompe." },
};

const PASSOS = [
  { titulo: "Quatro protozoários", texto: "Unicelulares e heterótrofos, cada um com um jeito de se mover. Gire e toque em cada um.", cam: [0, 1.5, 12.5], olhar: [0, 0, 0] },
  { titulo: "1. A ameba faz fagocitose", texto: "Os pseudópodes envolvem o alimento, que fica preso num vacúolo digestivo e é digerido por enzimas dos lisossomos.", cam: [-3.5, 3, 6], olhar: [-3.5, 1.9, 0] },
  { titulo: "2. O paramécio nada com cílios", texto: "Milhares de cílios batem como remos. Nas pontas, os vacúolos contráteis enchem e esvaziam, tirando o excesso de água.", cam: [3.5, 3, 6], olhar: [3.5, 1.9, 0] },
  { titulo: "3. O tripanossomo bate o flagelo", texto: "O Trypanosoma cruzi nada com um flagelo ligado a uma membrana ondulante. Chega à pessoa pelas fezes do barbeiro ou por alimentos contaminados.", cam: [-3.5, -1.2, 6], olhar: [-3.5, -2.2, 0] },
  { titulo: "4. O plasmódio nas hemácias", texto: "O parasita da malária entra nas hemácias, divide-se várias vezes e as rompe ao mesmo tempo. Os novos parasitas invadem outras hemácias, e vem a febre.", cam: [3.5, -1.5, 7], olhar: [3.5, -2.4, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["ameba", "paramecio", "tripanossomo", "plasmodio", "vacuolo", "nucleo"],
  passos: PASSOS,
  rotuloComecar: "Ver em ação ›",
  distMin: 3, distMax: 30,
  envolventes: ["ameba", "paramecio", "hemacia"],
  construir({ THREE, cena, mat, marcar }) {
    const vidro = (cor, op = 0.45) => mat(cor, { transparent: true, opacity: op, depthWrite: false });
    const R = (t, cor, x, y, z, alt = 0.4) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };

    // ---------- AMEBA (deformável) ----------
    const geoA = new THREE.SphereGeometry(1.3, 48, 32); const baseA = geoA.attributes.position.array.slice();
    const gA = new THREE.Group(); gA.position.set(1, 1.9, 0); cena.add(gA);
    const ameba = new THREE.Mesh(geoA, vidro(0x9fb8ff, 0.5)); ameba.position.set(-4.5, 0, 0); ameba.scale.y = 0.55; gA.add(marcar(ameba, "ameba"));
    const nucA = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 14), mat(CORES.roxo)); nucA.position.set(-4.9, 0, 0.2); gA.add(marcar(nucA, "nucleo"));
    const comida = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), mat(0x2fbf71)); gA.add(marcar(comida, "alimento"));
    const vacD = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), vidro(0xffe08a, 0.35)); gA.add(vacD);
    const rAmeba = R("ameba", "#3815E8", -3.5, 3.3, 0);

    // ---------- PARAMÉCIO ----------
    const par = new THREE.Group(); par.position.set(3.5, 1.9, 0); cena.add(par);
    const corpoP = new THREE.Mesh(new THREE.CapsuleGeometry(0.6, 2.2, 12, 24), vidro(0xb7f5dd, 0.55)); corpoP.rotation.z = Math.PI / 2; corpoP.scale.set(1, 1, 0.8); par.add(marcar(corpoP, "paramecio"));
    const macro = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 14), mat(CORES.roxo)); macro.scale.set(1.4, 1, 1); par.add(marcar(macro, "nucleo"));
    const micro = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), mat(CORES.roxoEsc)); micro.position.set(0.45, 0.2, 0.15); par.add(marcar(micro, "nucleo"));
    const vacs = [-1.1, 1.1].map((x) => { const v = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), vidro(0x7fd3ff, 0.8)); v.position.set(x, 0.25, 0.2); par.add(marcar(v, "vacuolo")); return v; });
    const cilios = [];
    const mCil = mat(0x1c8d70);
    for (let i = 0; i < 70; i++) {
      const u = (i % 14) / 13, a = Math.floor(i / 14) / 5 * Math.PI * 2 + u;
      const x = -1.5 + u * 3, r = 0.62 * Math.sqrt(Math.max(0.15, 1 - Math.pow((x / 1.8), 6)));
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 5), mCil);
      const piv = new THREE.Group(); piv.position.set(x, Math.cos(a) * r, Math.sin(a) * r * 0.8); piv.rotation.x = -a;
      c.position.y = 0.16; piv.add(c); par.add(piv); cilios.push({ piv, fase: u * 6 });
    }
    const rPar = R("paramécio", "#1C8D70", 3.5, 3.4, 0), rVac = R("vacúolo contrátil", "#0A7FB5", 3.5, 0.7, 0.6, 0.34);

    // ---------- TRIPANOSSOMO ----------
    const tri = new THREE.Group(); tri.position.set(-3.5, -2.2, 0); cena.add(tri);
    const nT = 40, ptsT = () => Array.from({ length: nT }, (_, i) => new THREE.Vector3(-1.6 + (i / (nT - 1)) * 3.6, 0, 0));
    const mTri = mat(0xc9b6ff), mFlag = mat(CORES.laranja);
    let corpoT = null, flagT = null;
    function refazTri(t) {
      if (corpoT) { tri.remove(corpoT); corpoT.geometry.dispose(); tri.remove(flagT); flagT.geometry.dispose(); }
      const p = ptsT().map((v, i) => { v.y = Math.sin(i * 0.35 - t * 8) * 0.18; return v; });
      const raio = (s) => 0.05 + 0.28 * Math.sin(Math.PI * Math.min(1, s * 1.2));
      const cur = new THREE.CatmullRomCurve3(p.slice(0, 32));
      const g = new THREE.TubeGeometry(cur, 64, 0.26, 12, false);
      // afina as pontas
      const pos = g.attributes.position, c = new THREE.Vector3();
      for (let k = 0; k < pos.count; k++) {
        const seg = Math.floor(k / 13) / 64; const centro = cur.getPoint(Math.min(1, seg)); c.fromBufferAttribute(pos, k).sub(centro);
        c.multiplyScalar(raio(seg) / 0.26); pos.setXYZ(k, centro.x + c.x, centro.y + c.y, centro.z + c.z);
      }
      corpoT = marcar(new THREE.Mesh(g, mTri), "tripanossomo");
      flagT = marcar(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.slice(4)), 80, 0.04, 6, false), mFlag), "tripanossomo");
      flagT.position.y = 0.22; tri.add(corpoT, flagT);
    }
    refazTri(0);
    const nucT = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8), mat(CORES.roxo)); nucT.position.set(0, 0, 0.1); tri.add(marcar(nucT, "nucleo"));
    const rTri = R("tripanossomo", "#7A4BD6", -3.5, -1.0, 0), rFlag = R("flagelo", "#E07A00", -1.3, -1.5, 0, 0.34);

    // ---------- HEMÁCIAS E PLASMÓDIO ----------
    const sangue = new THREE.Group(); sangue.position.set(3.5, -2.6, 0); sangue.scale.setScalar(0.8); cena.add(sangue);
    const geoH = new THREE.TorusGeometry(0.5, 0.32, 16, 32);
    const mH = mat(0xe5484d);
    const hem = [[-1.6, 0], [0, 0], [1.6, 0], [-0.8, 1.3], [0.8, 1.3]].map(([x, y]) => { const h = new THREE.Mesh(geoH, mH.clone()); h.position.set(x, y, 0); h.userData.base = [x, y]; sangue.add(marcar(h, "hemacia")); return h; });
    const mPl = mat(0x6a3df0, { emissive: 0x1a0a60 });
    const parasitas = Array.from({ length: 8 }, () => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mPl); sangue.add(marcar(p, "plasmodio")); return p; });
    const rPl = R("plasmódio", "#3815E8", 3.5, -3.7, 0.5, 0.36), rHem = R("hemácias", "#C2262B", 3.5, -0.6, 0.5, 0.36);

    return {
      animar(dt, passo, t) {
        // ameba: ondula e estende um pseudópode na direção do alimento
        const pa = geoA.attributes.position, v = new THREE.Vector3();
        const c1 = passo === 1 ? (t % 6) / 6 : 0;
        const estende = passo === 1 ? suave(limitar(c1 / 0.4)) * (1 - suave(limitar((c1 - 0.55) / 0.3))) : 0;
        for (let k = 0; k < pa.count; k++) {
          v.set(baseA[k * 3], baseA[k * 3 + 1], baseA[k * 3 + 2]);
          const n = v.clone().normalize();
          let s = 1 + 0.08 * Math.sin(n.x * 4 + t * 2) * Math.cos(n.z * 3 + t * 1.5);
          const f = Math.max(0, n.x); s += estende * 0.9 * Math.pow(f, 6);
          const lado = Math.max(0, n.x) * Math.abs(n.z); s += estende * 0.6 * Math.pow(lado, 2);
          pa.setXYZ(k, v.x * s, v.y * s, v.z * s);
        }
        pa.needsUpdate = true; geoA.computeVertexNormals();
        const dentro = passo === 1 && c1 > 0.5;
        const pc = dentro ? -4.2 + (1 - suave(limitar((c1 - 0.5) / 0.3))) * 1.4 : -1.9;
        comida.position.set(passo === 1 ? pc : -2.6, 0, 0.3); comida.visible = passo <= 1;
        vacD.visible = dentro; vacD.position.copy(comida.position);
        comida.scale.setScalar(dentro && c1 > 0.85 ? 1 - (c1 - 0.85) / 0.15 * 0.6 : 1);
        rAmeba.visible = passo === 0;

        // paramécio: cílios batem, vacúolos pulsam, nada um pouco
        cilios.forEach((c) => (c.piv.children[0].rotation.z = Math.sin(t * 9 - c.fase) * 0.6));
        vacs.forEach((vv, i) => vv.scale.setScalar(0.4 + 0.6 * suave((Math.sin(t * 2.4 + i * Math.PI) + 1) / 2)));
        par.position.x = 3.5 + (passo === 2 ? Math.sin(t * 0.8) * 0.6 : 0);
        par.rotation.x = passo === 2 ? t * 0.8 : 0;
        rPar.visible = passo === 0 || passo === 2; rVac.visible = passo === 2;

        // tripanossomo: onda no corpo e no flagelo
        refazTri(passo === 3 ? t : t * 0.3);
        tri.position.x = -3.5 + (passo === 3 ? Math.sin(t * 0.6) * 0.5 : 0);
        rTri.visible = passo === 0 || passo === 3; rFlag.visible = passo === 3;

        // plasmódio: entra, divide, rompe
        const c4 = passo === 4 ? (t % 8) / 8 : 0.2;
        const alvo = hem[1];
        const entra = suave(limitar(c4 / 0.2)), divide = limitar((c4 - 0.25) / 0.35), rompe = suave(limitar((c4 - 0.65) / 0.15));
        const nPar = 1 + Math.floor(divide * 7);
        parasitas.forEach((p, i) => {
          p.visible = i < nPar;
          if (rompe > 0) { const a = i / 8 * Math.PI * 2; p.position.set(Math.cos(a) * (0.3 + rompe * 2.2), Math.sin(a) * (0.3 + rompe * 2.2), 0.3); }
          else if (i === 0 && entra < 1) p.position.set(-2.5 + entra * 2.5, -1 + entra, 0.4);
          else { const a = i / Math.max(1, nPar) * Math.PI * 2; p.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.35); }
        });
        alvo.visible = rompe < 0.6;
        alvo.scale.setScalar(1 + divide * 0.15);
        rPl.visible = passo === 0 || passo === 4; rHem.visible = passo === 4;
      },
    };
  },
});
