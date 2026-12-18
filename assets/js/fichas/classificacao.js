// Ficha interativa: as categorias taxonômicas como degraus, do domínio à espécie (gato doméstico)
import { iniciarFicha, CORES, suave } from "./palco.js";
import { rotulo, placa } from "./rotulos.js";

const NIVEIS = [
  ["dominio", "Domínio", "Eukarya", "O maior grupo da ficha: reúne todos os seres com células eucarióticas (com núcleo). A bactéria fica de fora: ela é do domínio Bacteria."],
  ["reino", "Reino", "Animalia", "Animais: multicelulares e heterotróficos por ingestão. A árvore (Plantae) e o cogumelo (Fungi) ficam de fora."],
  ["filo", "Filo", "Chordata", "Cordados: animais com notocorda em alguma fase da vida, como os vertebrados. A borboleta é de outro filo (Arthropoda)."],
  ["classe", "Classe", "Mammalia", "Mamíferos: pelos e glândulas mamárias. O sapo fica de fora: é da classe dos anfíbios (Amphibia)."],
  ["ordem", "Ordem", "Carnivora", "Carnívoros. O ser humano sai aqui: é da ordem Primates."],
  ["familia", "Família", "Felidae", "Felinos. O cão sai aqui: é da família Canidae, a mesma do lobo."],
  ["genero", "Gênero", "Felis", "O leão sai aqui: é do gênero Panthera (Panthera leo). Gato e leão são da mesma família, mas de gêneros diferentes."],
  ["especie", "Espécie", "Felis catus", "O gato doméstico. Nome científico: gênero com maiúscula, epíteto com minúscula, em itálico."],
];

// nível mais profundo que cada ser alcança (-1 = fora de Eukarya)
const SERES = [
  ["bacteria", "Bactéria", -1, "Domínio Bacteria. Procarionte: não tem núcleo, por isso fica fora de Eukarya."],
  ["arvore", "Ipê", 0, "Eukarya, mas do reino Plantae: faz fotossíntese."],
  ["cogumelo", "Cogumelo", 0, "Eukarya, mas do reino Fungi: fungo não é planta nem animal."],
  ["borboleta", "Borboleta", 1, "Animalia, mas do filo Arthropoda (exoesqueleto e pernas articuladas)."],
  ["sapo", "Sapo", 2, "Chordata, mas da classe Amphibia."],
  ["humano", "Ser humano", 3, "Homo sapiens: Mammalia, mas da ordem Primates."],
  ["cao", "Cão", 4, "Canis lupus familiaris: Carnivora, mas da família Canidae."],
  ["leao", "Leão", 5, "Panthera leo: Felidae, mas do gênero Panthera."],
  ["gato", "Gato", 7, "Felis catus: compartilha com o leão todas as categorias até a família."],
];

const R = (i) => 7.4 - i * 0.86; // raio externo de cada degrau
const ALT = 0.22;
const PARTES = {};
NIVEIS.forEach(([id, cat, nome, texto]) => (PARTES[id] = { nome: `${cat} ${nome}`, curto: cat, texto }));
SERES.forEach(([id, nome, , texto]) => (PARTES[id] = { nome, texto }));

const PASSOS = [
  { titulo: "Caixas dentro de caixas", texto: "Cada degrau é uma categoria. Quanto mais alto o degrau, menor o grupo. Gire com o dedo e toque nos seres e nos degraus.", cam: [0, 9.5, 12.5], olhar: [0, 0.4, 0] },
  ...NIVEIS.map(([, cat, nome, texto], i) => ({
    titulo: `${i + 1}. ${cat}: ${nome}`,
    texto,
    cam: [0, 2.4 + R(i) * 0.95, 2.2 + R(i) * 1.25],
    olhar: [0, (i + 1) * ALT, 0],
  })),
  { titulo: "Do geral ao específico", texto: "Do domínio para a espécie, o grupo tem cada vez menos seres, e eles são cada vez mais parecidos. Gato e leão dividem 6 categorias; gato e ser humano, só 4.", cam: [6, 7, 9], olhar: [0, 0.6, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: NIVEIS.map((n) => n[0]),
  passos: PASSOS,
  rotuloComecar: "Subir os degraus ›",
  distMin: 3, distMax: 26,
  construir({ THREE, cena, mat, marcar }) {
    const cores = [0x3815e8, 0x4a2cf0, 0x5d44f2, 0x1c8d70, 0x22a382, 0x2bb892, 0x35d4a6, 0x3effb6];
    const degraus = NIVEIS.map(([id, cat, nome], i) => {
      const m = mat(cores[i], { transparent: true, opacity: 1 });
      const d = new THREE.Mesh(new THREE.CylinderGeometry(R(i), R(i), ALT, 72), m);
      d.position.y = i * ALT + ALT / 2;
      cena.add(marcar(d, id));
      const p = placa(i === 7 ? nome : `${cat}: ${nome}`, { cor: null, letra: i >= 5 ? "#141414" : "#ffffff", tam: 64, altura: 0.36 });
      p.rotation.x = -Math.PI / 2;
      const meio = i === 7 ? 0.55 : (R(i) + R(i + 1)) / 2;
      p.position.set(0, (i + 1) * ALT + 0.012, meio);
      cena.add(p);
      return { d, m, p };
    });

    // seres: cada um fica no degrau mais alto a que pertence
    function figura(id) {
      const g = new THREE.Group();
      const add = (geo, cor, x, y, z, extra) => { const o = new THREE.Mesh(geo, mat(cor, extra)); o.position.set(x, y, z); g.add(o); return o; };
      if (id === "bacteria") { const c = add(new THREE.CapsuleGeometry(0.16, 0.42, 6, 14), 0x7fc8ff, 0, 0.22, 0); c.rotation.z = Math.PI / 2; }
      else if (id === "arvore") { add(new THREE.CylinderGeometry(0.06, 0.08, 0.6, 10), 0x7a5230, 0, 0.3, 0); add(new THREE.SphereGeometry(0.34, 18, 12), 0xf2c94c, 0, 0.75, 0); }
      else if (id === "cogumelo") { add(new THREE.CylinderGeometry(0.08, 0.1, 0.4, 12), 0xf4ead8, 0, 0.2, 0); add(new THREE.SphereGeometry(0.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xd9472b, 0, 0.38, 0); }
      else if (id === "borboleta") { add(new THREE.CapsuleGeometry(0.04, 0.3, 4, 8), CORES.preto, 0, 0.35, 0); for (const s of [-1, 1]) { const a = add(new THREE.CircleGeometry(0.22, 18), 0xff9f1c, s * 0.2, 0.4, 0, { side: THREE.DoubleSide }); a.rotation.y = s * 0.5; } }
      else {
        const cor = { sapo: 0x6abf4b, humano: 0xe0a77a, cao: 0xb07a4a, leao: 0xe0b04a, gato: 0x8a8a96 }[id];
        add(new THREE.CapsuleGeometry(0.16, 0.34, 6, 14), cor, 0, 0.33, 0);
        add(new THREE.SphereGeometry(0.15, 16, 12), cor, 0, 0.72, 0);
        if (id === "leao") add(new THREE.TorusGeometry(0.15, 0.06, 8, 18), 0x9a5a1c, 0, 0.72, -0.02);
        if (id === "gato" || id === "cao" || id === "leao") for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.05, 0.12, 8), cor, s * 0.08, 0.86, 0);
      }
      return g;
    }

    const seres = SERES.map(([id, nome, nivel], k) => {
      const g = figura(id);
      const ang = -Math.PI / 2 + (k - 4) * 0.5; // espalhados no fundo dos degraus
      const raio = nivel < 0 ? R(0) + 0.8 : nivel === 7 ? 0.3 : (R(nivel) + R(nivel + 1)) / 2;
      const yBase = nivel < 0 ? 0 : (nivel + 1) * ALT;
      g.position.set(Math.cos(ang) * raio, yBase, Math.sin(ang) * raio);
      g.rotation.y = -ang - Math.PI / 2;
      const r = rotulo(nome, { cor: "#ffffff", letra: "#141414", altura: 0.42 });
      r.position.set(0, 1.25, 0);
      g.add(r);
      cena.add(marcar(g, id));
      return { g, nivel, y0: yBase, materiais: [] };
    });
    seres.forEach((s) => s.g.traverse((o) => { if (o.isMesh) { o.material.transparent = true; s.materiais.push(o.material); } }));

    return {
      animar(dt, passo, t, k) {
        const nivel = passo >= 1 && passo <= 8 ? passo - 1 : -2; // -2 = mostrar tudo
        degraus.forEach(({ m, p }, i) => {
          const alvo = nivel === -2 || i >= nivel ? 1 : 0.25;
          m.opacity += (alvo - m.opacity) * k;
          m.emissive.setHex(i === nivel ? 0x1f1f55 : 0);
          p.material.opacity = m.opacity;
        });
        seres.forEach((s) => {
          const dentro = nivel === -2 || s.nivel >= nivel;
          const alvo = dentro ? 1 : 0.18;
          s.materiais.forEach((mm) => (mm.opacity += (alvo - mm.opacity) * k));
          const pulo = dentro && nivel >= 0 ? 0.08 * Math.abs(Math.sin(t * 3)) * (s.nivel === nivel ? 1 : 0) : 0;
          s.g.position.y = s.y0 + pulo;
          s.g.children.forEach((c) => { if (c.isSprite) c.material.opacity = Math.max(0.15, s.materiais[0].opacity); });
        });
      },
    };
  },
});
