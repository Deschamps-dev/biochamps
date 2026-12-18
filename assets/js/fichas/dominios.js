// Ficha interativa: a árvore dos três domínios, os reinos de eucariontes, a endossimbiose e os vírus fora da árvore
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo, junta } from "./rotulos.js";

const PARTES = {
  luca: { nome: "Ancestral comum universal", curto: "Ancestral comum", texto: "O ancestral de todos os seres atuais. Por isso todos têm DNA, praticamente o mesmo código genético, ribossomos e membrana plasmática." },
  bacteria: { nome: "Domínio Bacteria", curto: "Bacteria", texto: "Procariontes: sem núcleo, DNA no nucleoide. Parede com peptidoglicano. Decompositoras, fixadoras de nitrogênio, cianobactérias e algumas causadoras de doenças." },
  archaea: { nome: "Domínio Archaea", curto: "Archaea", texto: "Procariontes sem peptidoglicano na parede. Muitas vivem em ambientes extremos. São mais aparentadas com os eucariontes do que com as bactérias." },
  eukarya: { nome: "Domínio Eukarya", curto: "Eukarya", texto: "Seres com células eucarióticas: núcleo e organelas membranosas, como mitocôndrias. Inclui protoctistas, plantas, fungos e animais." },
  protoctista: { nome: "Reino Protoctista", curto: "Protoctista", texto: "Protozoários (unicelulares heterotróficos, como a ameba) e algas (autotróficas, sem tecidos verdadeiros). Grupo artificial para a cladística." },
  plantae: { nome: "Reino Plantae", curto: "Plantae", texto: "Multicelulares fotossintetizantes, parede de celulose, reserva de amido e embrião protegido pela planta-mãe." },
  fungi: { nome: "Reino Fungi", curto: "Fungi", texto: "Heterotróficos por absorção, parede de quitina e reserva de glicogênio. Fungo não é planta." },
  animalia: { nome: "Reino Animalia", curto: "Animalia", texto: "Multicelulares heterotróficos por ingestão, sem parede celular, reserva de glicogênio e fase de blástula." },
  virus: { nome: "Vírus", texto: "Acelulares: ácido nucleico envolto por proteínas. Não pertencem a nenhum reino nem domínio." },
};

const PASSOS = [
  { titulo: "A árvore da vida", texto: "Três domínios e, dentro de Eukarya, os reinos de eucariontes. Gire com o dedo e toque nos grupos.", cam: [0.4, 1.4, 14.5], olhar: [0.4, 0.9, 0] },
  { titulo: "1. Uma origem comum", texto: "Todos os seres atuais descendem de um ancestral comum universal. Os fósseis mais antigos são de procariontes, com cerca de 3,5 bilhões de anos.", cam: [-0.6, 0.2, 10], olhar: [-0.6, -0.4, 0] },
  { titulo: "2. Bacteria", texto: "Procariontes com parede de peptidoglicano. Woese (1990) separou os procariontes em dois domínios comparando o RNA dos ribossomos.", cam: [-3, 2, 7], olhar: [-3.6, 2.2, 0] },
  { titulo: "3. Archaea", texto: "Também procariontes, mas com parede e membrana diferentes. Muitas vivem em fontes termais e lagos muito salgados.", cam: [-1, 2, 7], olhar: [-1.4, 2.2, 0] },
  { titulo: "4. Archaea e Eukarya são irmãs", texto: "Archaea e Eukarya saem do mesmo nó. Por isso o grupo \"procariontes\" (Monera) não é monofilético.", cam: [0.5, 1, 9], olhar: [0.4, 0.6, 0] },
  { titulo: "5. Endossimbiose", texto: "Uma bactéria passou a viver dentro de uma célula maior e virou a mitocôndria. Os cloroplastos surgiram do mesmo jeito, a partir de bactérias fotossintetizantes.", cam: [3, 1.2, 7.5], olhar: [2.8, 0.6, 0] },
  { titulo: "6. Os reinos de eucariontes", texto: "Protoctista, Plantae, Fungi e Animalia estão todos dentro do domínio Eukarya. Domínio é maior que reino.", cam: [2.2, 3, 8], olhar: [2.2, 2.8, 0] },
  { titulo: "7. Fungos e animais", texto: "Fungos e animais são grupos-irmãos: os dois guardam glicogênio e têm quitina (na parede dos fungos e no exoesqueleto dos insetos).", cam: [3.6, 3.2, 6.5], olhar: [3.6, 3.2, 0] },
  { titulo: "8. E os vírus?", texto: "Os vírus ficam fora da árvore: são acelulares, sem metabolismo próprio, e não pertencem a nenhum reino nem domínio.", cam: [4, -0.6, 8], olhar: [4.6, -2.1, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["bacteria", "archaea", "eukarya", "protoctista", "plantae", "fungi", "animalia", "virus"],
  passos: PASSOS,
  rotuloComecar: "Percorrer a árvore ›",
  distMin: 3, distMax: 24,
  girarNoInicio: false,
  construir({ THREE, cena, mat, marcar }) {
    const m = { raiz: mat(0x2509b0), bac: mat(0x5f8fd0), arq: mat(0xd9822b), euk: mat(0x1c8d70) };
    const P = {
      luca: [-0.6, -2.4, 0], n1: [-1.4, -1.1, 0], n2: [0.2, -0.3, 0], e: [2.2, 1.4, 0], fa: [3.6, 2.6, 0],
      bacteria: [-3.6, 2.6, 0], archaea: [-1.4, 2.6, 0],
      protoctista: [0.6, 3.6, 0], plantae: [1.9, 3.8, 0], fungi: [3.0, 3.9, 0], animalia: [4.4, 3.9, 0],
    };
    const ramos = [
      ["luca", "n1", m.raiz, "luca"], ["n1", "bacteria", m.bac, "bacteria"], ["n1", "n2", m.raiz, "luca"],
      ["n2", "archaea", m.arq, "archaea"], ["n2", "e", m.euk, "eukarya"],
      ["e", "protoctista", m.euk, "protoctista"], ["e", "plantae", m.euk, "plantae"], ["e", "fa", m.euk, "eukarya"],
      ["fa", "fungi", m.euk, "fungi"], ["fa", "animalia", m.euk, "animalia"],
    ];
    const tubos = ramos.map(([a, b, mm, parte]) => { const t = tubo(P[a], P[b], 0.075, mm); cena.add(marcar(t, parte)); return { t, a, b }; });
    for (const k of ["n1", "n2", "e", "fa"]) cena.add(junta(P[k], 0.11, m.raiz));
    const luca = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), mat(CORES.menta, { emissive: 0x000000 }));
    luca.position.set(...P.luca);
    cena.add(marcar(luca, "luca"));

    // células e seres nas pontas
    const em = (o, p, dy = 0.35) => { o.position.set(p[0], p[1] + dy, p[2]); cena.add(o); return o; };
    const capsula = (cor) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.6, 8, 18), mat(cor, { roughness: 0.35 })); c.rotation.z = Math.PI / 2; const g = new THREE.Group(); g.add(c); return g; };
    const bac = em(capsula(0x7fb4ff), P.bacteria, 0.35); bac.children[0].add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.1, 0.025, 48, 6), mat(0x2509b0)));
    const arq = em(capsula(0xf0a24b), P.archaea, 0.35); arq.children[0].add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.1, 0.025, 48, 6, 3, 5), mat(0x7a3d00)));
    marcar(bac, "bacteria"); marcar(arq, "archaea");

    // célula eucariótica no nó de Eukarya (onde acontece a endossimbiose)
    const cel = new THREE.Group();
    const memb = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 22), mat(0x9ff0d4, { transparent: true, opacity: 0.35, depthWrite: false }));
    const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16), mat(0x3815e8));
    nucleo.position.set(-0.12, 0.05, 0);
    cel.add(memb, nucleo);
    cel.position.set(P.e[0] + 0.9, P.e[1] - 1.1, 0.8);
    cena.add(marcar(cel, "eukarya"));
    const mito = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.22, 6, 12), mat(0xff7a59));
    mito.rotation.z = Math.PI / 2;
    cena.add(mito);
    const mitoFora = new THREE.Vector3(cel.position.x + 1.7, cel.position.y - 0.2, 0.8), mitoDentro = new THREE.Vector3(cel.position.x + 0.25, cel.position.y - 0.2, 0.8);

    const ameba = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 2), mat(0x9fd1c0, { flatShading: false }));
    const pos = ameba.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pos, i); const f = 1 + 0.25 * Math.sin(v.x * 9) * Math.cos(v.y * 7); pos.setXYZ(i, v.x * f, v.y * f, v.z * f); }
    ameba.geometry.computeVertexNormals();
    marcar(em(ameba, P.protoctista), "protoctista");
    const planta = new THREE.Group();
    planta.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.6, 8), mat(0x3f9b4f)));
    for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 8), mat(0x2f8f45)); f.scale.set(1, 0.3, 0.6); f.position.set(s * 0.18, 0.15 + (s > 0 ? 0.1 : 0), 0); planta.add(f); }
    marcar(em(planta, P.plantae, 0.45), "plantae");
    const cog = new THREE.Group();
    cog.add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.32, 12), mat(0xf4ead8)));
    const chapeu = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xd9472b)); chapeu.position.y = 0.14; cog.add(chapeu);
    marcar(em(cog, P.fungi, 0.32), "fungi");
    const peixe = new THREE.Group();
    const corpo = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), mat(0xf2a93b)); corpo.scale.set(1.4, 0.8, 0.5); peixe.add(corpo);
    const cauda = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 3), mat(0xf2a93b)); cauda.rotation.z = Math.PI / 2; cauda.position.x = -0.44; peixe.add(cauda);
    marcar(em(peixe, P.animalia), "animalia");

    // vírus fora da árvore
    const virus = new THREE.Group();
    virus.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), mat(0xb455d9, { flatShading: true })));
    const ico = new THREE.IcosahedronGeometry(0.32, 0).attributes.position;
    for (let i = 0; i < ico.count; i += 3) { const v = new THREE.Vector3().fromBufferAttribute(ico, i).normalize(); const e = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 6), mat(0x6c2b8f)); e.position.copy(v.clone().multiplyScalar(0.38)); e.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v); virus.add(e); }
    virus.position.set(4.8, -2.3, 0);
    cena.add(marcar(virus, "virus"));

    const nomes = [["Bacteria", P.bacteria, "#5F8FD0"], ["Archaea", P.archaea, "#D9822B"], ["Protoctista", P.protoctista, "#1C8D70"], ["Plantae", P.plantae, "#1C8D70"], ["Fungi", P.fungi, "#1C8D70"], ["Animalia", P.animalia, "#1C8D70"]];
    const rots = nomes.map(([t, p, c]) => { const r = rotulo(t, { cor: c, altura: 0.34 }); r.position.set(p[0], p[1] + 1.05, 0); cena.add(r); return r; });
    const rE = rotulo("Eukarya", { cor: "#1C8D70", altura: 0.4 }); rE.position.set(P.e[0] - 1.0, P.e[1] + 0.15, 0.2); cena.add(rE);
    const rV = rotulo("Vírus: fora da árvore", { cor: "#8A3DB8", altura: 0.32 }); rV.position.set(4.8, -1.55, 0); cena.add(rV);
    const rL = rotulo("Ancestral comum", { cor: "#2509B0", altura: 0.3 }); rL.position.set(P.luca[0] + 1.4, P.luca[1] - 0.2, 0); cena.add(rL);

    return {
      animar(dt, passo, t, k) {
        luca.material.emissive.setHex(passo === 1 ? 0x1fa57f : 0);
        luca.scale.setScalar(passo === 1 ? 1.2 + 0.12 * Math.sin(t * 5) : 1);
        // endossimbiose: a bactéria entra na célula no passo 5 e fica lá depois
        const e = passo === 5 ? suave(limitar((t - 0.6) / 2.4)) : passo > 5 ? 1 : 0;
        mito.position.lerpVectors(mitoFora, mitoDentro, e);
        mito.visible = passo >= 5;
        mito.rotation.y += dt * (1 - e);
        ameba.rotation.y += dt * 0.6;
        virus.rotation.y += dt * 0.5; virus.rotation.x += dt * 0.2;
        virus.position.y = -2.3 + 0.12 * Math.sin(t * 2);
        peixe.rotation.y = Math.sin(t * 1.5) * 0.4;
        // destaque das irmãs no passo 4 e fungos/animais no passo 7
        const brilho = (parte) => (passo === 4 && (parte === "archaea" || parte === "eukarya")) || (passo === 7 && (parte === "fungi" || parte === "animalia"));
        tubos.forEach(({ t: tb }) => tb.scale.set(brilho(tb.userData.parte) ? 1.7 : 1, 1, brilho(tb.userData.parte) ? 1.7 : 1));
      },
    };
  },
});
