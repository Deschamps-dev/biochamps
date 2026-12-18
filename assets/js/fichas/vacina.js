// Ficha interativa: vacina, linfócitos, anticorpos e memória imunológica (com gráfico das respostas)
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  antigeno: { nome: "Antígeno", curto: "Antígeno", texto: "Molécula estranha que o sistema imunitário reconhece, como as proteínas da superfície de um vírus. A vacina leva antígenos sem causar a doença." },
  linfocito: { nome: "Linfócito B", curto: "Linfócito B", texto: "Glóbulo branco que reconhece um antígeno específico. Ativado, multiplica-se e origina plasmócitos e células de memória." },
  plasmocito: { nome: "Plasmócito", curto: "Plasmócito", texto: "Célula originada do linfócito B que produz e libera anticorpos." },
  anticorpo: { nome: "Anticorpo", curto: "Anticorpo", texto: "Proteína em forma de Y (imunoglobulina) que se liga ao antígeno, neutraliza o invasor e sinaliza sua presença a outras células de defesa." },
  memoria: { nome: "Célula de memória", curto: "Memória", texto: "Linfócito que guarda o reconhecimento do antígeno. Num novo contato, a resposta é mais rápida e mais intensa." },
  grafico: { nome: "Gráfico", curto: "Gráfico", texto: "Quantidade de anticorpos no sangue ao longo do tempo. A resposta ao segundo contato é mais rápida e muito maior do que a primeira." },
};

const PASSOS = [
  { titulo: "Vacina e memória imunológica", texto: "À esquerda, o que acontece no corpo; à direita, a quantidade de anticorpos no sangue. Gire com o dedo e toque nas partes.", cam: [0.2, 0.6, 13.5], olhar: [0.2, 0, 0] },
  { titulo: "1. A vacina", texto: "A vacina leva antígenos que não causam a doença: vírus mortos ou atenuados, partes do vírus ou instruções genéticas para produzi-las.", cam: [-2.6, 0.6, 8.5], olhar: [-2.6, 0, 0] },
  { titulo: "2. Reconhecimento", texto: "Entre muitos linfócitos B, só o que tem receptores que se encaixam no antígeno é ativado.", cam: [-2.6, 0.6, 8], olhar: [-2.6, 0, 0] },
  { titulo: "3. Resposta primária", texto: "O linfócito ativado se multiplica. Parte das células vira plasmócito e libera anticorpos. Essa primeira resposta é lenta e fraca: leva dias ou semanas.", cam: [0.2, 0.6, 12.5], olhar: [0.2, 0, 0] },
  { titulo: "4. Memória", texto: "Os anticorpos diminuem com o tempo, mas ficam as células de memória. É a imunização ativa: o próprio corpo produziu a defesa.", cam: [0.2, 0.6, 12.5], olhar: [0.2, 0, 0] },
  { titulo: "5. Contato com o vírus de verdade", texto: "Quando o vírus chega, as células de memória respondem logo: muitos anticorpos, rápido, antes de a doença se instalar. É a resposta secundária.", cam: [0.2, 0.6, 12.5], olhar: [0.2, 0, 0] },
  { titulo: "6. E o soro?", texto: "O soro traz anticorpos prontos, produzidos por outro organismo (como o cavalo, no soro antiofídico). A ação é imediata, mas temporária, e não forma memória: é a imunização passiva.", cam: [0.2, 0.6, 12.5], olhar: [0.2, 0, 0] },
  { titulo: "Ativa ou passiva, natural ou artificial", texto: "Vacina: ativa artificial. Ter a doença: ativa natural. Soro: passiva artificial. Anticorpos do leite materno: passiva natural.", cam: [0.2, 0.6, 13.5], olhar: [0.2, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["antigeno", "linfocito", "plasmocito", "anticorpo", "memoria", "grafico"],
  passos: PASSOS,
  rotuloComecar: "Tomar a vacina ›",
  distMin: 4, distMax: 24,
  girarNoInicio: false,
  construir({ THREE, cena, mat, marcar }) {
    // ---------- peças ----------
    function virus(cor) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), mat(cor, { flatShading: true })));
      const ico = new THREE.IcosahedronGeometry(0.22, 0).attributes.position;
      for (let i = 0; i < ico.count; i += 3) {
        const v = new THREE.Vector3().fromBufferAttribute(ico, i).normalize();
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(0xffd166));
        e.position.copy(v.multiplyScalar(0.27));
        g.add(e);
      }
      return g;
    }
    const geoY = [new THREE.CylinderGeometry(0.025, 0.025, 0.2, 6), new THREE.CylinderGeometry(0.025, 0.025, 0.16, 6)];
    function anticorpo() {
      const g = new THREE.Group(), m = mat(0xff7a59);
      const haste = new THREE.Mesh(geoY[0], m); haste.position.y = -0.1; g.add(haste);
      for (const s of [-1, 1]) { const b = new THREE.Mesh(geoY[1], m); b.position.set(s * 0.055, 0.06, 0); b.rotation.z = -s * 0.7; g.add(b); }
      return g;
    }
    function linfocito(cor) {
      const g = new THREE.Group();
      const corpo = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 16), mat(cor, { emissive: 0x000000 }));
      g.add(corpo);
      const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 12), mat(0x3815e8, { transparent: true, opacity: 0.55 }));
      g.add(nuc);
      for (let i = 0; i < 8; i++) { const y = anticorpo(); const a = (i / 8) * Math.PI * 2; y.scale.setScalar(0.6); y.position.set(Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0); y.rotation.z = a - Math.PI / 2; g.add(y); }
      g.userData.corpo = corpo;
      return g;
    }

    // linfócitos: o 0 é o que reconhece o antígeno
    const coresL = [0x9fb7ff, 0xc6b8ff, 0xb8d8ff, 0xd0c4ff, 0xa9c9ff];
    const posL = [[-2.6, -0.4], [-4.3, 1.2], [-4.4, -1.6], [-1.0, 1.6], [-1.1, -2.0]];
    const linfs = posL.map(([x, y], i) => { const l = linfocito(coresL[i]); l.position.set(x, y, 0); cena.add(marcar(l, "linfocito")); return l; });
    // clones do linfócito ativado: viram plasmócitos ou células de memória
    const clones = Array.from({ length: 6 }, (_, i) => {
      const mem = i % 2 === 0;
      const l = linfocito(mem ? 0x3effb6 : 0xffb199);
      l.scale.setScalar(mem ? 0.85 : 1.05);
      cena.add(marcar(l, mem ? "memoria" : "plasmocito"));
      const a = (i / 6) * Math.PI * 2 + 0.3;
      return { l, mem, alvo: new THREE.Vector3(-2.6 + Math.cos(a) * 1.35, -0.4 + Math.sin(a) * 1.35, 0.2) };
    });
    // antígenos da vacina (cinza) e vírus de verdade (roxo)
    const vacinas = Array.from({ length: 5 }, (_, i) => { const v = virus(0x9a9aa8); cena.add(marcar(v, "antigeno")); return { v, a: i * 1.26 }; });
    const reais = Array.from({ length: 7 }, (_, i) => { const v = virus(0x8a3db8); cena.add(marcar(v, "antigeno")); return { v, a: i * 0.9 }; });
    // anticorpos soltos
    const acs = Array.from({ length: 26 }, (_, i) => { const a = anticorpo(); a.scale.setScalar(1.6); cena.add(marcar(a, "anticorpo")); return { a, fase: i * 0.77, r: 1.4 + (i % 5) * 0.45 }; });
    const rCorpo = rotulo("No corpo", { cor: "#3815E8", altura: 0.42 }); rCorpo.position.set(-2.6, 2.9, 0); cena.add(rCorpo);

    // ---------- gráfico ----------
    const G = { x0: 1.2, y0: -2.2, w: 4.6, h: 3.6 };
    const gx = (u) => G.x0 + u * G.w, gy = (v) => G.y0 + v * G.h;
    const eixo = mat(CORES.preto);
    const painel = new THREE.Mesh(new THREE.PlaneGeometry(G.w + 0.9, G.h + 1.3), mat(0xffffff, { transparent: true, opacity: 0.85 }));
    painel.position.set(G.x0 + G.w / 2, G.y0 + G.h / 2 + 0.05, -0.15);
    cena.add(marcar(painel, "grafico"));
    cena.add(tubo([gx(0), gy(0), 0], [gx(1.02), gy(0), 0], 0.025, eixo), tubo([gx(0), gy(0), 0], [gx(0), gy(1.02), 0], 0.025, eixo));
    const rot = (t, x, y, o = {}) => { const r = rotulo(t, { cor: null, letra: o.letra ?? "#141414", altura: o.altura ?? 0.34, depthTest: false }); r.position.set(x, y, 0.05); cena.add(r); return r; };
    rot("anticorpos", gx(0) + 0.05, gy(1.1));
    rot("tempo →", gx(0.9), gy(0) - 0.3);
    const marcaVac = rot("vacina", gx(0.05), gy(0) - 0.3, { letra: "#555" });
    const marcaVir = rot("vírus", gx(0.55), gy(0) - 0.3, { letra: "#8A3DB8" });
    const marcaSoro = rot("soro", gx(0.05), gy(0) - 0.3, { letra: "#1C8D70" });
    const rPri = rot("1ª resposta", gx(0.18), gy(0.42), { letra: "#3815E8", altura: 0.26 });
    const rSec = rot("2ª resposta", gx(0.66), gy(1.03), { letra: "#3815E8", altura: 0.26 });
    const rSoro = rot("anticorpos prontos", gx(0.3), gy(0.72), { letra: "#1C8D70", altura: 0.26 });

    const onda = (u, u0, tr, a, tau) => (u < u0 ? 0 : u - u0 < tr ? a * suave((u - u0) / tr) : a * Math.exp(-(u - u0 - tr) / tau));
    const fVac = (u) => onda(u, 0.05, 0.14, 0.28, 0.12) + onda(u, 0.55, 0.06, 0.92, 0.5);
    const fSoro = (u) => onda(u, 0.05, 0.015, 0.62, 0.1);
    function curva(f, cor) {
      // curva parametrizada pelo tempo (u), não pelo comprimento: assim o desenho parcial acompanha o eixo do tempo
      const c = new THREE.Curve();
      c.getPoint = (u, alvo = new THREE.Vector3()) => alvo.set(gx(u), gy(f(u)) + 0.03, 0.02);
      c.getPointAt = c.getPoint;
      const geo = new THREE.TubeGeometry(c, 400, 0.04, 6);
      const m = new THREE.Mesh(geo, mat(cor, { emissive: cor, emissiveIntensity: 0.25 }));
      cena.add(marcar(m, "grafico"));
      return { m, total: geo.index.count };
    }
    const cVac = curva(fVac, 0x3815e8), cSoro = curva(fSoro, 0x1c8d70);
    const mostrar = (c, u) => { c.m.visible = u > 0.001; c.m.geometry.setDrawRange(0, Math.floor((c.total * limitar(u)) / 6) * 6); };

    const est = { uVac: 0, uSoro: 0 };
    const tmp = new THREE.Vector3();
    return {
      animar(dt, passo, t, k) {
        const corpo = passo <= 5 || passo === 7;
        // antígenos da vacina: entram no passo 1, o 0 se prende ao linfócito ativado no 2, somem a partir do 4
        vacinas.forEach(({ v, a }, i) => {
          v.visible = passo >= 1 && passo <= 3;
          const entra = passo === 1 ? suave(limitar(t / 2)) : 1;
          const livre = tmp.set(-2.6 + Math.cos(a + t * 0.4) * 1.9, -0.4 + Math.sin(a + t * 0.4) * 1.5, 0.3);
          if (i === 0 && passo >= 2) livre.set(-2.6 + 0.62, -0.4 + 0.2, 0.3);
          v.position.set(livre.x - 4 * (1 - entra), livre.y, livre.z);
          v.rotation.y += dt;
        });
        // linfócito 0 brilha quando reconhece
        linfs.forEach((l, i) => {
          l.visible = corpo && !(passo === 6);
          l.userData.corpo.material.emissive.setHex(i === 0 && passo === 2 ? 0x2a2a90 * (0.5 + 0.5 * Math.sin(t * 6) > 0.5 ? 1 : 0) : 0);
          l.position.y = posL[i][1] + 0.06 * Math.sin(t * 1.3 + i);
        });
        // clones: aparecem no passo 3; plasmócitos somem no 4 (memória fica) e voltam no 5
        clones.forEach(({ l, mem, alvo }, i) => {
          const vis = (passo === 3) || (passo >= 4 && passo <= 5 && mem) || (passo === 5 && !mem && t > 0.8) || (passo === 7 && mem);
          l.visible = vis;
          const s = passo === 3 ? suave(limitar((t - i * 0.25) / 1.2)) : 1;
          l.position.set(-2.6 + (alvo.x + 2.6) * s, -0.4 + (alvo.y + 0.4) * s, alvo.z);
          l.userData.corpo.material.emissive.setHex(mem && passo >= 4 ? 0x1f6b55 : 0);
        });
        // vírus de verdade no passo 5: entram e são cercados por anticorpos
        reais.forEach(({ v, a }) => {
          v.visible = passo === 5;
          const entra = suave(limitar(t / 1.5));
          v.position.set(-2.6 + Math.cos(a + t * 0.2) * 2.2 - 5 * (1 - entra), -0.4 + Math.sin(a + t * 0.2) * 1.8, 0.4);
          v.rotation.x += dt;
        });
        // anticorpos: poucos na 1ª resposta, muitos na 2ª e no soro
        const qtd = passo === 3 ? Math.floor(limitar((t - 1.5) / 3) * 6) : passo === 5 ? Math.floor(limitar((t - 1) / 1.5) * 26) : passo === 6 ? Math.floor(limitar(1 - (t - 3) / 4) * 20) : 0;
        acs.forEach(({ a, fase, r }, i) => {
          a.visible = i < qtd;
          const alvoV = passo === 5 ? reais[i % reais.length].v.position : null;
          if (alvoV) { const ang = fase * 3; a.position.set(alvoV.x + Math.cos(ang) * 0.38, alvoV.y + Math.sin(ang) * 0.38, alvoV.z); a.rotation.z = ang - Math.PI / 2; }
          else { a.position.set(-2.6 + Math.cos(fase + t * 0.5) * r, -0.4 + Math.sin(fase * 1.3 + t * 0.4) * r * 0.7, 0.3); a.rotation.z += dt * 0.8; }
        });
        // gráfico
        const alvoVac = passo === 3 ? 0.27 * limitar(t / 3) : passo === 4 ? 0.27 + 0.25 * limitar(t / 2.5) : passo === 5 || passo === 7 ? 0.52 + 0.48 * limitar(t / 3) : passo === 6 ? 0 : 0;
        const alvoSoro = passo === 6 ? limitar(t / 4) : 0;
        est.uVac = passo === 0 || passo === 6 ? 0 : alvoVac;
        est.uSoro = alvoSoro;
        mostrar(cVac, est.uVac); mostrar(cSoro, est.uSoro);
        marcaVac.visible = passo >= 1 && passo !== 6; marcaVir.visible = passo === 5 || passo === 7; marcaSoro.visible = passo === 6;
        rPri.visible = est.uVac > 0.22; rSec.visible = est.uVac > 0.7; rSoro.visible = passo === 6 && t > 0.8;
      },
    };
  },
});
