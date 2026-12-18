// Ficha interativa: o cladograma dos vertebrados em 3D, com as novidades evolutivas e os tipos de grupo
import { iniciarFicha, CORES } from "./palco.js";
import { rotulo, tubo, junta } from "./rotulos.js";

const GRUPOS = [
  ["lampreia", "Lampreia", "Peixe sem mandíbula (ágnato). Tem crânio, mas não tem mandíbula."],
  ["tubarao", "Tubarão", "Tem mandíbula, mas o esqueleto é cartilaginoso."],
  ["peixe", "Peixe ósseo", "Tem esqueleto ósseo, mas não tem quatro membros."],
  ["sapo", "Sapo", "Anfíbio: tetrápode, mas sem âmnio (o ovo se desenvolve na água)."],
  ["mamifero", "Mamífero", "Amniota com pelos e glândulas mamárias."],
  ["lagarto", "Lagarto", "Amniota. Réptil, mais distante das aves que o crocodilo."],
  ["crocodilo", "Crocodilo", "Amniota. O parente vivo mais próximo das aves."],
  ["ave", "Ave", "Amniota com penas. Irmã dos crocodilos (arcossauros)."],
];
// novidades: [id, nome, texto, ramo onde fica (índice do nó; "m"/"a" = ramo do mamífero/da ave), primeiro grupo que a tem]
const NOVIDADES = [
  ["cranio", "1 · Crânio", "Caixa que protege o encéfalo. Surgiu no ancestral de todos os vertebrados do esquema.", -1, 0],
  ["mandibula", "2 · Mandíbula", "Define os gnatostomados: todos, menos a lampreia.", 0, 1],
  ["osso", "3 · Esqueleto ósseo", "Peixes ósseos e tetrápodes. O tubarão tem esqueleto de cartilagem.", 1, 2],
  ["membros", "4 · Quatro membros", "Define os tetrápodes: anfíbios, mamíferos, répteis e aves.", 2, 3],
  ["amnio", "5 · Âmnio", "Bolsa que protege o embrião no ovo. Define os amniotas: mamíferos, répteis e aves.", 3, 4],
  ["pelos", "6 · Pelos e mamas", "Só nos mamíferos.", "m", 4],
  ["penas", "7 · Penas", "Só nas aves, entre os grupos atuais.", "a", 7],
];
const PARTES = {};
GRUPOS.forEach(([id, nome, texto]) => (PARTES[id] = { nome, texto }));
NOVIDADES.forEach(([id, nome, texto]) => (PARTES[id] = { nome, curto: nome.split(" · ")[1], texto }));

const PASSOS = [
  { titulo: "O cladograma dos vertebrados", texto: "Cada ponta é um grupo atual; cada nó é um ancestral comum. Gire com o dedo e toque nos grupos e nas marcas.", cam: [0, 1.2, 10], olhar: [0, 0.8, 0] },
  ...NOVIDADES.map(([, nome, texto]) => ({ titulo: nome, texto: texto + " Os grupos que herdaram a novidade acendem.", cam: [0, 1, 9.8], olhar: [0, 0.8, 0] })),
  { titulo: "Ler pelos nós", texto: "Crocodilo e ave saem do mesmo nó: são grupos-irmãos. O lagarto, apesar de parecer mais com o crocodilo, é mais distante dele do que a ave.", cam: [3.5, 2, 7], olhar: [2.4, 1.8, 0] },
  { titulo: "Girar o nó não muda nada", texto: "Veja o nó de crocodilo e ave girar: os nomes trocam de lugar, mas o parentesco é o mesmo. A ordem das pontas não importa.", cam: [4, 3.5, 7], olhar: [2.4, 2, 0] },
  { titulo: "Monofilético", texto: "Amniotas: o ancestral com âmnio e todos os seus descendentes (mamíferos, lagarto, crocodilo e ave). É um clado.", cam: [0.6, 1.2, 9.4], olhar: [0.6, 0.9, 0] },
  { titulo: "Parafilético", texto: "\"Répteis\" tradicionais: lagarto e crocodilo, sem a ave. O grupo deixa de fora um descendente do mesmo ancestral.", cam: [0.6, 1.2, 9.4], olhar: [0.6, 0.9, 0] },
  { titulo: "Polifilético", texto: "\"Endotérmicos\": mamíferos e aves. A temperatura constante surgiu duas vezes, de forma independente, e o grupo não inclui o ancestral comum.", cam: [0.6, 1.2, 9.4], olhar: [0.6, 0.9, 0] },
];
const DESTAQUE = { 8: [6, 7], 9: [6, 7], 10: [4, 5, 6, 7], 11: [5, 6], 12: [4, 7] };

iniciarFicha({
  partes: PARTES,
  chips: NOVIDADES.map((n) => n[0]),
  passos: PASSOS,
  rotuloComecar: "Ver as novidades ›",
  distMin: 4, distMax: 24,
  girarNoInicio: false,
  construir({ THREE, cena, mat, marcar }) {
    // geometria em "escada": pontas no alto, nós no tronco diagonal
    const ES = 1.15, TOPO = 3.2, DX = -4.3, DY = -2.6;
    const ponta = (i) => [i * ES + DX, TOPO, 0];
    const no = (i) => [DX + 3.5 * ES + 0.5 * ES * i, DY + 1.5 * ES + 0.5 * ES * i, 0]; // nós 0..6
    const raiz = [no(0)[0] - 0.9, no(0)[1] - 0.9, 0];
    const mRamo = mat(0x3815e8), mRaiz = mat(0x2509b0);
    const add = (o) => (cena.add(o), o);
    add(tubo(raiz, no(0), 0.07, mRaiz));
    for (let i = 0; i < 6; i++) add(tubo(no(i), no(i + 1), 0.07, mRamo));
    for (let i = 0; i < 7; i++) { if (i < 6) add(tubo(no(i), ponta(i), 0.07, mRamo)); add(junta(no(i), 0.1, mRamo)); }

    // o par crocodilo + ave fica num grupo que pode girar em torno do nó 6
    const par = new THREE.Group();
    par.position.set(...no(6));
    cena.add(par);
    const rel = (p) => [p[0] - no(6)[0], p[1] - no(6)[1], p[2]];
    par.add(tubo([0, 0, 0], rel(ponta(7)), 0.07, mRamo));
    par.add(tubo([0, 0, 0], rel(ponta(6)), 0.07, mRamo));

    const cores = [0x7a7aa0, 0x5f8fb0, 0x3f8fd0, 0x6abf4b, 0xe0a77a, 0x9bbf4b, 0x4f8f5a, 0xf2a93b];
    const pontas = GRUPOS.map(([id, nome], i) => {
      const g = new THREE.Group();
      const m = mat(cores[i], { emissive: 0x000000 });
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.26, 22, 16), m));
      const r = rotulo(nome, { cor: "#ffffff", letra: "#141414", altura: 0.36 });
      r.position.y = 0.58;
      g.add(r);
      const p = ponta(i);
      if (i >= 6) { g.position.set(...rel(p)); par.add(g); } else { g.position.set(...p); cena.add(g); }
      marcar(g, id);
      return { g, m, r };
    });

    // marcas das novidades: anéis no ramo, com número
    const marcas = NOVIDADES.map(([id, nome, , onde], k) => {
      let a, b, alvo = cena;
      if (onde === -1) { a = raiz; b = no(0); }
      else if (onde === "m") { a = no(4); b = ponta(4); }
      else if (onde === "a") { a = rel(no(6)).map(() => 0); b = rel(ponta(7)); alvo = par; }
      else { a = no(onde); b = no(onde + 1); }
      const meio = a.map((v, j) => (v + b[j]) / 2);
      const dir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0).normalize();
      const m = mat(CORES.menta, { emissive: 0x000000 });
      const anel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.065, 10, 24), m);
      anel.position.set(...meio);
      anel.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
      const n = rotulo(String(k + 1), { cor: "#1C8D70", altura: 0.32 });
      n.position.set(meio[0] + 0.32, meio[1] - 0.18, 0.1);
      alvo.add(anel, n);
      marcar(anel, id);
      return { anel, m, n };
    });

    const giro = { v: 0 };
    return {
      animar(dt, passo, t, k) {
        // quem acende: nos passos das novidades, os grupos que herdaram; depois, os destaques de cada passo
        let acesos = null;
        if (passo >= 1 && passo <= 7) {
          const [, , , onde, primeiro] = NOVIDADES[passo - 1];
          acesos = onde === "m" ? [4] : onde === "a" ? [7] : GRUPOS.map((_, i) => i).filter((i) => i >= primeiro);
        } else if (DESTAQUE[passo]) acesos = DESTAQUE[passo];
        pontas.forEach(({ m, r }, i) => {
          const on = acesos ? acesos.includes(i) : false;
          m.emissive.setHex(on ? 0x2f9f7f : 0x000000);
          const op = !acesos || on ? 1 : 0.35;
          m.transparent = true; m.opacity += (op - m.opacity) * k; r.material.opacity = m.opacity;
        });
        marcas.forEach(({ anel, m, n }, j) => {
          const ativo = passo === j + 1;
          const s = ativo ? 1.35 + 0.15 * Math.sin(t * 6) : 1;
          anel.scale.setScalar(s);
          m.emissive.setHex(ativo ? 0x1fa57f : 0x000000);
          m.transparent = true;
          const op = passo >= 1 && passo <= 7 && !ativo && j + 1 > passo ? 0.25 : 1;
          m.opacity += (op - m.opacity) * k; n.material.opacity = m.opacity;
        });
        // o par gira no passo 9 e volta nos outros
        const alvoGiro = passo === 9 ? (t > 0.8 ? Math.PI : 0) : 0;
        giro.v += (alvoGiro - giro.v) * k * 0.6;
        par.rotation.y = giro.v;
      },
    };
  },
});
