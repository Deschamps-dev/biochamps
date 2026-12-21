// Ficha interativa: plano básico dos cordados, notocorda → vértebras, corações de 2, 3 e 4 cavidades, ovo amniótico e circulação dupla
import { iniciarFicha, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  corpo: { nome: "Cordado (plano básico)", curto: "Cordado", texto: "Animal alongado, como o anfioxo, que mostra as quatro características dos cordados." },
  notocorda: { nome: "Notocorda", texto: "Bastão flexível de sustentação ao longo das costas. Nos vertebrados, é substituída pela coluna vertebral." },
  nervoso: { nome: "Tubo nervoso dorsal", texto: "Fica nas costas, acima da notocorda, e é oco. Origina o encéfalo e a medula espinal." },
  fendas: { nome: "Fendas faríngeas", texto: "Aberturas na faringe. Nos peixes, formam as fendas das brânquias." },
  cauda: { nome: "Cauda pós-anal", texto: "Parte do corpo que continua depois do ânus." },
  vertebras: { nome: "Vértebras", texto: "Peças que formam a coluna vertebral e protegem a medula espinal." },
  c2: { nome: "Coração de peixe", curto: "2 cavidades", texto: "Um átrio e um ventrículo. Só sangue venoso passa por ele; a circulação é simples." },
  c3: { nome: "Coração de anfíbio", curto: "3 cavidades", texto: "Dois átrios e um ventrículo, onde o sangue arterial e o venoso se misturam em parte: circulação dupla e incompleta." },
  c4: { nome: "Coração de ave ou mamífero", curto: "4 cavidades", texto: "Dois átrios e dois ventrículos. O sangue arterial e o venoso não se misturam: circulação dupla e completa." },
  ovo: { nome: "Ovo amniótico", curto: "Ovo", texto: "Ovo com casca e anexos embrionários, de répteis e aves. Permitiu a reprodução longe da água." },
  amnio: { nome: "Âmnio", texto: "Bolsa com líquido que envolve o embrião e evita o ressecamento." },
  vitelo: { nome: "Saco vitelínico", texto: "Guarda o vitelo, a reserva de alimento do embrião." },
  alantoide: { nome: "Alantoide", texto: "Guarda as excretas (ácido úrico) e, com o cório, faz as trocas gasosas." },
};

const PASSOS = [
  { titulo: "Cordados por dentro", texto: "Um cordado, três corações e um ovo amniótico. Gire e toque em cada parte.", cam: [0, 4, 12], olhar: [0, 1, 0] },
  { titulo: "1. As quatro marcas", texto: "Tubo nervoso nas costas, notocorda logo abaixo, fendas na faringe e cauda depois do ânus.", cam: [-5, 1.8, 4.2], olhar: [-5, 1, 0] },
  { titulo: "2. Da notocorda às vértebras", texto: "Nos vertebrados, a notocorda do embrião é substituída pelas vértebras, que formam a coluna e protegem a medula.", cam: [-5, 1.6, 3.6], olhar: [-5, 1, 0] },
  { titulo: "3. 2, 3 e 4 cavidades", texto: "Azul é sangue venoso, vermelho é arterial, roxo é misturado. Peixe: só venoso. Anfíbio: mistura no ventrículo. Ave e mamífero: nenhuma mistura.", cam: [0, 1.6, 5.5], olhar: [0, 1, 0] },
  { titulo: "4. Circulação dupla", texto: "No coração de 4 cavidades, o lado direito manda o sangue venoso aos pulmões e o esquerdo manda o arterial ao corpo. O sangue passa duas vezes pelo coração.", cam: [1.8, 1.4, 6], olhar: [1.8, 1.1, 0] },
  { titulo: "5. O ovo amniótico", texto: "Dentro da casca, o embrião cresce no líquido do âmnio, se alimenta do vitelo e guarda as excretas na alantoide.", cam: [5.4, 1.3, 6.2], olhar: [5.4, 0.9, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["notocorda", "nervoso", "fendas", "cauda", "c2", "c3", "c4", "amnio", "vitelo", "alantoide"],
  passos: PASSOS,
  rotuloComecar: "Ver por dentro ›",
  distMin: 2.5, distMax: 30,
  construir({ THREE, cena, mat, marcar }) {
    const R = (t, cor, x, y, z, alt = 0.32) => { const r = rotulo(t, { cor, altura: alt }); r.position.set(x, y, z); cena.add(r); return r; };
    const VEN = 0x2f6fe0, ART = 0xd8283a, MIS = 0x8a3fb0;

    // ===== CORDADO (x = -5)
    const cord = new THREE.Group(); cord.position.set(-5, 1, 0); cena.add(cord);
    const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 2.6, 10, 24), mat(0xf2c9b0, { transparent: true, opacity: 0.28, depthWrite: false }));
    corpo.rotation.z = Math.PI / 2; cord.add(marcar(corpo, "corpo"));
    const noto = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.0, 14), mat(0xf2c14e)); noto.rotation.z = Math.PI / 2; noto.position.y = 0.05; cord.add(marcar(noto, "notocorda"));
    const nerv = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.9, 14), mat(0x3effb6)); nerv.rotation.z = Math.PI / 2; nerv.position.y = 0.24; cord.add(marcar(nerv, "nervoso"));
    const fendas = Array.from({ length: 4 }, (_, i) => { const f = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 20), mat(0x3815e8)); f.position.set(1.05 - i * 0.22, -0.12, 0.38); cord.add(marcar(f, "fendas")); return f; });
    const anus = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), mat(0x141414)); anus.position.set(-0.8, -0.38, 0.1); cord.add(anus);
    const cauda = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 16), mat(0xe8a98a, { transparent: true, opacity: 0.6 })); cauda.rotation.z = Math.PI / 2; cauda.scale.set(1, 1, 0.3); cauda.position.set(-2.0, 0, 0); cord.add(marcar(cauda, "cauda"));
    const verts = Array.from({ length: 13 }, (_, i) => { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.15, 16), mat(0xf5f0e6)); v.rotation.z = Math.PI / 2; v.position.set(1.3 - i * 0.22, 0.05, 0); v.scale.setScalar(0.01); cord.add(marcar(v, "vertebras")); return v; });
    const rotC = [R("tubo nervoso dorsal", "#1C8D70", -5, 1.75, 0), R("notocorda", "#B8860B", -3.6, 1.45, 0), R("fendas faríngeas", "#3815E8", -4.1, 0.45, 0.4), R("cauda pós-anal", "#C2262B", -6.9, 1.4, 0)];
    const rVert = R("vértebras", "#555555", -3.6, 1.45, 0);
    const rCord = R("cordado", "#3815E8", -5, 2.0, 0);

    // ===== CORAÇÕES (x = -1.8, 0, 1.8)
    const cam = (r, cor, x, y, g, chave) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(cor)); m.position.set(x, y, 0); g.add(marcar(m, chave)); return m; };
    const h2 = new THREE.Group(); h2.position.set(-1.8, 1, 0); cena.add(h2);
    const h2c = [cam(0.3, VEN, 0, 0.35, h2, "c2"), cam(0.38, VEN, 0, -0.2, h2, "c2")];
    const h3 = new THREE.Group(); h3.position.set(0, 1, 0); cena.add(h3);
    const h3c = [cam(0.28, VEN, -0.25, 0.38, h3, "c3"), cam(0.28, ART, 0.25, 0.38, h3, "c3"), cam(0.42, MIS, 0, -0.2, h3, "c3")];
    const h4 = new THREE.Group(); h4.position.set(1.8, 1, 0); cena.add(h4);
    const h4c = [cam(0.26, VEN, -0.24, 0.38, h4, "c4"), cam(0.26, ART, 0.24, 0.38, h4, "c4"), cam(0.32, VEN, -0.22, -0.2, h4, "c4"), cam(0.32, ART, 0.22, -0.2, h4, "c4")];
    const septo = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.2, 0.5), mat(0xf5f0e6)); septo.position.y = 0.08; h4.add(septo);
    const rotH = [R("peixe: 2", "#2F6FE0", -1.8, 2.0, 0), R("anfíbio: 3", "#8A3FB0", 0, 2.0, 0), R("ave/mamífero: 4", "#D8283A", 1.8, 2.0, 0)];
    // circulação dupla em volta do coração de 4 cavidades
    const pulm = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), mat(0xf0a0b0)); pulm.position.set(1.8, 2.25, -0.3); cena.add(pulm);
    const corpoAlvo = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.3), mat(0xc9b28f)); corpoAlvo.position.set(1.8, -0.15, -0.3); cena.add(corpoAlvo);
    const rPul = R("pulmões", "#C2262B", 2.5, 2.5, -0.3, 0.26), rCor = R("corpo", "#8A5A2A", 2.5, -0.15, -0.3, 0.26);
    const alcaP = new THREE.CatmullRomCurve3([[1.58, 1.2], [1.2, 1.9], [1.8, 2.3], [2.4, 1.9], [2.02, 1.4]].map(([x, y]) => new THREE.Vector3(x, y, -0.3)));
    const alcaS = new THREE.CatmullRomCurve3([[2.02, 0.8], [2.5, 0.3], [1.8, -0.15], [1.1, 0.3], [1.58, 0.8]].map(([x, y]) => new THREE.Vector3(x, y, -0.3)));
    const gotas = []; [alcaP, alcaS].forEach((curva, j) => { for (let k = 0; k < 10; k++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(VEN)); cena.add(g); gotas.push({ g, curva, k, j }); } });

    // ===== OVO AMNIÓTICO (x = 5)
    const ovo = new THREE.Group(); ovo.position.set(5, 1, 0); cena.add(ovo);
    const casca = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 24), mat(0xf6efe0, { transparent: true, opacity: 0.25, depthWrite: false })); casca.scale.set(1, 1.3, 1); ovo.add(marcar(casca, "ovo"));
    const amnio = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), mat(0x9fd8ff, { transparent: true, opacity: 0.35, depthWrite: false })); amnio.position.set(0, 0.35, 0); ovo.add(marcar(amnio, "amnio"));
    const vitelo = new THREE.Mesh(new THREE.SphereGeometry(0.38, 20, 16), mat(0xf2b705)); vitelo.position.set(0, -0.45, 0); ovo.add(marcar(vitelo, "vitelo"));
    const alant = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), mat(0x2fbf71, { transparent: true, opacity: 0.7 })); alant.position.set(0.45, -0.05, 0.1); ovo.add(marcar(alant, "alantoide"));
    const emb = new THREE.Group(); emb.position.set(0, 0.35, 0); ovo.add(emb);
    const embC = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.07, 10, 24, Math.PI * 1.4), mat(0xf0a58a)); emb.add(marcar(embC, "amnio"));
    const embH = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), mat(0xf0a58a)); embH.position.set(0.16, 0, 0); emb.add(embH);
    const cordao = tubo([0, 0.2, 0], [0, -0.15, 0], 0.025, mat(0xd98a8a)); ovo.add(cordao);
    const rotO = [R("âmnio", "#2F6FE0", 5, 2.35, 0, 0.26), R("saco vitelínico", "#B8860B", 3.9, 0.55, 0.3, 0.26), R("alantoide", "#1C8D70", 6.4, 0.95, 0.2, 0.26)];
    const rOvo = R("ovo amniótico", "#E07A00", 5, 2.7, 0);

    return {
      animar(dt, passo, t) {
        const T = Math.max(0, t);
        rCord.visible = rOvo.visible = passo === 0;
        rotC.forEach((r) => (r.visible = passo === 1));
        rVert.visible = passo === 2;
        rotH.forEach((r) => (r.visible = passo === 0 || passo === 3));
        rPul.visible = rCor.visible = passo === 4;
        rotO.forEach((r) => (r.visible = passo === 5));
        // cordado: ondula; no passo 2 as vértebras surgem e a notocorda encolhe
        cord.rotation.y = Math.sin(T * 0.8) * 0.12;
        cauda.rotation.y = Math.sin(T * 4) * 0.35;
        const v = passo === 2 ? suave(limitar(T / 2.5)) : passo > 2 ? 1 : 0;
        verts.forEach((m, i) => m.scale.setScalar(Math.max(0.01, suave(limitar(v * 1.6 - i * 0.05)))));
        noto.scale.set(Math.max(0.05, 1 - v * 0.95), 1, Math.max(0.05, 1 - v * 0.95));
        fendas.forEach((f, i) => f.scale.setScalar(1 + 0.08 * Math.sin(T * 3 + i)));
        // batimentos
        const bat = (fase) => 1 + 0.07 * Math.max(0, Math.sin(T * 5 + fase));
        [h2c, h3c, h4c].forEach((arr) => arr.forEach((m, i) => m.scale.setScalar(bat(i < 2 && arr !== h2c ? 0 : 1.6))));
        // circulação dupla
        const mostraG = passo === 4 || passo === 0;
        gotas.forEach(({ g, curva, k, j }) => {
          g.visible = mostraG;
          const u = ((T * 0.18 + k / 10) % 1 + 1) % 1;
          g.position.copy(curva.getPoint(u));
          // pulmonar: sai venoso e volta arterial; sistêmica: sai arterial e volta venoso
          const arterial = j === 0 ? u > 0.45 : u < 0.55;
          g.material.color.setHex(arterial ? ART : VEN);
        });
        // ovo: o embrião cresce no passo 5 e o vitelo diminui
        const c = passo === 5 ? suave(limitar(T / 4)) : 0.3;
        emb.scale.setScalar(0.6 + c * 0.8);
        emb.rotation.z = Math.sin(T * 1.2) * 0.15;
        vitelo.scale.setScalar(1.1 - c * 0.45);
        alant.scale.setScalar(0.8 + c * 0.6);
      },
    };
  },
});
