// Ficha interativa: modelo chave-fechadura, especificidade e desnaturação de uma enzima
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  enzima: { nome: "Enzima", curto: "Enzima", texto: "Proteína que acelera uma reação química sem ser consumida. Depois da reação, está pronta para agir de novo." },
  ativo: { nome: "Sítio ativo", curto: "Sítio ativo", texto: "Região da enzima com forma própria, onde o substrato se encaixa." },
  substrato: { nome: "Substrato", curto: "Substrato", texto: "Molécula sobre a qual a enzima age. Só o substrato com a forma certa se encaixa no sítio ativo." },
  produto: { nome: "Produtos", texto: "Moléculas formadas na reação. Elas se soltam e a enzima fica livre." },
  errado: { nome: "Outra molécula", texto: "Tem forma diferente e não se encaixa no sítio ativo: a enzima é específica." },
};

const PASSOS = [
  { titulo: "Enzimas em 3D", texto: "Uma enzima com seu sítio ativo e o substrato ao lado. Gire, aproxime e toque nas partes.", cam: [0, 1.5, 10], olhar: [1, 0, 0] },
  { titulo: "1. O encaixe", texto: "O substrato entra no sítio ativo como uma chave na fechadura e forma o complexo enzima–substrato.", cam: [0, 1.5, 9], olhar: [0.6, 0, 0] },
  { titulo: "2. A reação", texto: "No complexo, a reação acontece com muito menos energia de ativação. Aqui o substrato é quebrado em dois produtos.", cam: [0, 1.5, 9], olhar: [0.6, 0, 0] },
  { titulo: "3. Enzima livre de novo", texto: "Os produtos se soltam e a enzima sai intacta: ela não é consumida e pode agir sobre outro substrato.", cam: [0, 1.5, 10], olhar: [1, 0, 0] },
  { titulo: "4. Especificidade", texto: "Uma molécula de outra forma não se encaixa no sítio ativo e não reage. Cada enzima age sobre um substrato (ou poucos).", cam: [0, 1.5, 10], olhar: [1, 0, 0] },
  { titulo: "5. Calor demais: desnaturação", texto: "Acima da temperatura ótima, a enzima perde sua forma (desnatura). O sítio ativo se deforma e o substrato não se encaixa mais.", cam: [0, 1.5, 9], olhar: [0.6, 0, 0] },
];

const ABERTURA = Math.PI / 3; // ângulo da "fatia" do sítio ativo

iniciarFicha({
  partes: PARTES,
  chips: ["enzima", "ativo", "substrato"],
  passos: PASSOS,
  rotuloComecar: "Encaixar ›",
  distMin: 3, distMax: 22,
  construir({ THREE, cena, mat, marcar }) {
    const matEnz = mat(CORES.roxo), matAtivo = mat(CORES.menta, { emissive: 0x0f3b2f });
    const matSub = mat(0xf2c94c), matErr = mat(0xff6b9d), matQuente = mat(CORES.laranja);
    const R = 1.8;

    // enzima: forma achatada (extrudada) com um entalhe em cunha voltado para +X
    const PROF = 1.0, APICE = R * 0.3;
    const a0 = ABERTURA / 2;
    const ext = { depth: PROF, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.14, bevelSegments: 4, curveSegments: 48 };
    function formaEnzima(raio, abre, apice) {
      const f = new THREE.Shape();
      f.moveTo(apice, 0);
      f.lineTo(Math.cos(abre) * raio(abre), Math.sin(abre) * raio(abre));
      for (let i = 1; i <= 64; i++) {
        const a = abre + (i / 64) * (Math.PI * 2 - 2 * abre);
        f.lineTo(Math.cos(a) * raio(a), Math.sin(a) * raio(a));
      }
      f.lineTo(apice, 0);
      return f;
    }
    const enz = new THREE.Group();
    cena.add(enz);
    const corpo = new THREE.Mesh(new THREE.ExtrudeGeometry(formaEnzima(() => R, a0, APICE), ext), matEnz);
    corpo.position.z = -PROF / 2;
    enz.add(marcar(corpo, "enzima"));
    // enzima desnaturada: contorno irregular e entalhe quase fechado
    const torto = (a) => R * (1 + 0.14 * Math.sin(3 * a + 0.5) + 0.08 * Math.cos(5 * a));
    const corpoQ = new THREE.Mesh(new THREE.ExtrudeGeometry(formaEnzima(torto, a0 * 0.3, R * 0.75), ext), matQuente);
    corpoQ.position.z = -PROF / 2;
    enz.add(marcar(corpoQ, "enzima"));
    // bordas do sítio ativo (menta), na frente e atrás
    const paredes = new THREE.Group();
    enz.add(paredes);
    const zf = PROF / 2 + 0.2;
    for (const z of [zf, -zf]) for (const s of [1, -1]) {
      paredes.add(marcar(tubo([APICE, 0, z], [Math.cos(a0) * R, s * Math.sin(a0) * R, z], 0.08, matAtivo), "ativo"));
    }
    const rotEnz = rotulo("enzima", { cor: "#3815E8", altura: 0.45 }); rotEnz.position.set(-0.6, 2.4, 0); enz.add(rotEnz);
    const rotAt = rotulo("sítio ativo", { cor: "#1C8D70", altura: 0.38 }); rotAt.position.set(1.4, -1.9, 0.8); enz.add(rotAt);

    // substrato: cunha que encaixa no entalhe, formada por duas metades (os produtos)
    const xb = Math.cos(a0) * R + 0.35, yb = Math.sin(a0) * R + 0.35 * Math.tan(a0);
    function meiaCunha(sinal) {
      const f = new THREE.Shape();
      f.moveTo(APICE + 0.06, 0);
      f.lineTo(xb, sinal * yb);
      f.lineTo(xb, 0);
      f.lineTo(APICE + 0.06, 0);
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: PROF * 0.9, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.04, bevelSegments: 2 }), matSub);
      m.position.z = -PROF * 0.45;
      const g = new THREE.Group();
      g.add(marcar(m, "substrato"));
      return g;
    }
    const sub = new THREE.Group();
    const metA = meiaCunha(-1), metB = meiaCunha(1);
    sub.add(metA, metB);
    cena.add(sub);
    const rotSub = rotulo("substrato", { cor: "#B8860B", altura: 0.4 }); rotSub.position.set(1.5, 1.8, 0); sub.add(rotSub);
    const rotProd = rotulo("produtos", { cor: "#B8860B", altura: 0.4 }); cena.add(rotProd);

    // molécula errada: um cubo
    const errado = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), matErr);
    marcar(errado, "errado");
    cena.add(errado);
    const rotErr = rotulo("não encaixa", { cor: "#D6336C", altura: 0.38 }); cena.add(rotErr);

    const rotCalor = rotulo("desnaturada", { cor: "#E07A00", altura: 0.42 }); rotCalor.position.set(-0.6, 2.5, 0); cena.add(rotCalor);

    return {
      animar(dt, passo, t, k) {
        // posição do substrato: x=4.5 longe, x=0 encaixado
        let x = 4.5, sep = 0;
        if (passo === 1) x = 4.5 * (1 - suave(limitar(t / 2)));
        else if (passo === 2) { x = 0; sep = suave(limitar((t - 0.8) / 1.2)) * 0.25; }
        else if (passo === 3) { x = 0; sep = 0.25 + suave(limitar(t / 2)) * 2.2; }
        else if (passo === 5) { x = 4.5 - Math.abs(Math.sin(t * 1.6)) * 1.3; }
        sub.position.x = x;
        sub.visible = passo !== 4;
        // produtos se afastam (para cima/baixo e para fora)
        metA.position.set(sep * 1.2, -sep, 0);
        metB.position.set(sep * 1.2, sep, 0);
        rotSub.visible = passo <= 1 || passo === 5;
        rotProd.visible = passo === 3;
        rotProd.position.set(3.6, 2.4, 0);
        metA.rotation.z = passo === 3 ? -sep * 0.3 : 0;
        metB.rotation.z = passo === 3 ? sep * 0.3 : 0;

        // molécula errada: chega e ricocheteia
        errado.visible = rotErr.visible = passo === 4;
        if (passo === 4) {
          const c = (t % 3) / 3;
          const ex = 2.6 + Math.abs(Math.sin(c * Math.PI)) * 2.4;
          errado.position.set(ex, 0, 0);
          errado.rotation.set(t * 0.6, t * 0.8, 0);
          rotErr.position.set(ex, 1.3, 0);
        }

        // calor: a enzima perde a forma e o entalhe se fecha
        const q = passo === 5 ? suave(limitar(t / 2)) : 0;
        corpo.visible = paredes.visible = q < 0.5;
        corpoQ.visible = q >= 0.5;
        corpo.scale.setScalar(1 - 0.3 * Math.min(1, q * 2));
        corpoQ.scale.setScalar(0.7 + 0.3 * Math.max(0, q * 2 - 1));
        enz.rotation.z = q * 0.12 * Math.sin(t * 2);
        rotCalor.visible = passo === 5;
        rotEnz.visible = passo !== 5;
      },
    };
  },
});
