// Ficha interativa: cromossomos X e Y (regiões e tipos de herança) e crossing-over (linkage)
import { iniciarFicha, CORES, suave } from "./palco.js";
import { rotulo } from "./rotulos.js";

const PARTES = {
  x: { nome: "Cromossomo X", curto: "X", texto: "Maior que o Y. Sua região não homóloga (roxa) tem genes sem correspondente no Y, como os do daltonismo e da hemofilia: herança ligada ao sexo." },
  y: { nome: "Cromossomo Y", curto: "Y", texto: "Pequeno, só existe nos homens. Na região não homóloga (laranja) ficam os genes holândricos e o SRY, que leva à formação dos testículos." },
  homologa: { nome: "Região homóloga", curto: "Região homóloga", texto: "Trecho em comum entre X e Y, que permite o pareamento na meiose. Seus genes têm herança parcialmente ligada ao sexo." },
  dalt: { nome: "Gene do daltonismo", texto: "Fica na região não homóloga do X. O homem tem uma só cópia (é hemizigoto): basta um alelo recessivo para ser daltônico." },
  sry: { nome: "Gene SRY", texto: "No Y. Ativa a formação dos testículos no embrião. Genes do Y passam de pai para todos os filhos homens." },
  par: { nome: "Par de homólogos com A e B", curto: "Linkage", texto: "Os genes A e B estão no mesmo cromossomo: estão ligados (linkage) e tendem a ir juntos para o mesmo gameta." },
};

const PASSOS = [
  { titulo: "Cromossomos sexuais e genes ligados", texto: "À esquerda, X e Y. À direita, um par de homólogos com dois genes ligados. Gire e toque nas partes.", cam: [0, 2, 12], olhar: [0, 0.5, 0] },
  { titulo: "1. X e Y são diferentes", texto: "O X é bem maior. A região homóloga (verde) permite o pareamento; as regiões não homólogas têm genes exclusivos.", cam: [-3, 1.5, 9.5], olhar: [-3, 0.5, 0] },
  { titulo: "2. Herança ligada ao X", texto: "O gene do daltonismo (faixa branca) fica na região não homóloga do X. O homem, com um só X, é hemizigoto. Por isso a doença é mais comum em homens.", cam: [-3.6, 1, 8], olhar: [-3.6, 0.3, 0] },
  { titulo: "3. Herança restrita ao Y", texto: "Genes da região não homóloga do Y, como o SRY, passam de pai para todos os filhos homens e nunca aparecem em mulheres.", cam: [-2, 0.5, 7.5], olhar: [-2, 0.4, 0] },
  { titulo: "4. Genes ligados", texto: "Agora o par de homólogos AB/ab (posição cis). Sem permutação, formam-se só os gametas parentais AB e ab.", cam: [3, 1, 9.5], olhar: [3, 0.4, 0] },
  { titulo: "5. Crossing-over", texto: "Na prófase I, cromátides homólogas trocam pedaços. Surgem cromátides recombinantes, Ab e aB. Quanto mais longe A está de B, maior a chance de troca.", cam: [3, 1, 9.5], olhar: [3, 0.4, 0] },
  { titulo: "6. Taxa de recombinação", texto: "Só 2 das 4 cromátides trocam pedaços. Se 20% das células fazem crossing-over entre A e B, há 10% de recombinantes: a distância é de 10 UR (morganídeos).", cam: [3, 1.2, 10], olhar: [3, 0.4, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["x", "y", "homologa", "par"],
  passos: PASSOS,
  rotuloComecar: "Explorar ›",
  distMin: 3, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const R = 0.22;
    const segmento = (y0, y1, cor, parte, x) => {
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(R, Math.max(0.01, y1 - y0 - 2 * R), 6, 16), mat(cor));
      m.position.set(x, (y0 + y1) / 2, 0);
      return marcar(m, parte);
    };
    // X: duas cromátides
    for (const dx of [-0.25, 0.25]) {
      cena.add(segmento(-2, 1.4, CORES.roxo, "x", -4 + dx));
      cena.add(segmento(1.3, 2.4, CORES.verde, "homologa", -4 + dx));
      const d = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.16, 16), mat(0xffffff));
      d.position.set(-4 + dx, -0.6, 0); cena.add(marcar(d, "dalt"));
    }
    // Y
    for (const dx of [-0.25, 0.25]) {
      cena.add(segmento(-0.8, 0.9, CORES.laranja, "y", -2 + dx));
      cena.add(segmento(0.8, 1.9, CORES.verde, "homologa", -2 + dx));
      const s = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.16, 16), mat(0xffffff));
      s.position.set(-2 + dx, 0.2, 0); cena.add(marcar(s, "sry"));
    }
    const rx = rotulo("X", { altura: 0.5 }); rx.position.set(-4, 3, 0); cena.add(rx);
    const ry = rotulo("Y", { altura: 0.5 }); ry.position.set(-2, 2.5, 0); cena.add(ry);
    const rd = rotulo("daltonismo", { cor: "#ffffff", letra: "#3815E8", altura: 0.28 }); rd.position.set(-4.9, -0.6, 0.3); cena.add(rd);
    const rs = rotulo("SRY", { cor: "#ffffff", letra: "#E07A00", altura: 0.28 }); rs.position.set(-1.2, 0.2, 0.3); cena.add(rs);

    // par de homólogos com A e B: 4 cromátides, cada uma em 2 metades (para a troca)
    const corP = 0x3815e8, corM = 0x3effb6;
    const crom = [];
    const xs = [2.25, 2.7, 3.3, 3.75];
    xs.forEach((x, i) => {
      const cor = i < 2 ? corP : corM;
      const baixo = segmento(-2, 0.3, cor, "par", x);
      const cima = segmento(0.3, 2.4, cor, "par", x);
      const g = new THREE.Group(); g.add(cima); cena.add(baixo, g);
      crom.push({ x, cor, cima, g });
    });
    const letras = [];
    xs.forEach((x, i) => {
      const dom = i < 2;
      const a = rotulo(dom ? "A" : "a", { cor: "#ffffff", letra: "#141414", altura: 0.3 }); a.position.set(x, -1.3, 0.4); cena.add(a);
      const b = rotulo(dom ? "B" : "b", { cor: "#ffffff", letra: "#141414", altura: 0.3 }); b.position.set(x, 1.8, 0.4); cena.add(b);
      letras.push({ a, b });
    });
    const recomb = rotulo("Ab e aB: recombinantes", { cor: "#1C8D70", altura: 0.34 }); recomb.position.set(3, 3.1, 0); cena.add(recomb);
    const taxa = rotulo("2 de 4 cromátides trocam", { cor: "#3815E8", altura: 0.34 }); taxa.position.set(3, -2.6, 0); cena.add(taxa);

    return {
      animar(dt, passo, t, k) {
        const troca = passo >= 5 ? suave(Math.min(1, t / 1.5)) : 0;
        const f = passo === 6 ? 1 : troca;
        // cromátides internas (1 e 2) trocam as partes de cima
        [[1, 2], [2, 1]].forEach(([i, j]) => {
          const c = crom[i];
          c.cima.material.color.lerpColors(new THREE.Color(c.cor), new THREE.Color(crom[j].cor), f);
          c.g.position.z = Math.sin(f * Math.PI) * (i === 1 ? 0.5 : -0.5);
        });
        // após a troca, as letras de cima das cromátides 1 e 2 se invertem
        const trocou = f > 0.5;
        letras.forEach(({ b }, i) => {
          if (i === 1 || i === 2) {
            const dom = (i === 1) !== trocou;
            if (b.userData.dom !== dom) {
              b.userData.dom = dom;
              b.material.map = rotulo(dom ? "B" : "b", { cor: "#ffffff", letra: trocou ? "#1C8D70" : "#141414", altura: 0.3 }).material.map;
            }
          }
        });
        recomb.visible = passo >= 5;
        taxa.visible = passo === 6;
        rd.visible = passo === 0 || passo === 2;
        rs.visible = passo === 0 || passo === 3;
      },
    };
  },
});
