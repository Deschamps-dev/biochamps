// Ficha interativa: cidade de 100 pessoas, incidência, prevalência e vacinação
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, grupo, nome, cilindro, caixa, ale, painel } from "./formas.js";

const PARTES = {
  sadia: { nome: "Pessoa suscetível", curto: "Suscetíveis", texto: "Ainda não teve a doença e pode ser infectada." },
  nova: { nome: "Caso novo", curto: "Casos novos", texto: "Adoeceu hoje. Os casos novos em um período formam a incidência." },
  ativa: { nome: "Caso ativo", curto: "Casos ativos", texto: "Está doente agora, seja qual for o dia em que adoeceu. O total de casos existentes é a prevalência." },
  curada: { nome: "Pessoa recuperada", curto: "Recuperadas", texto: "Já teve a doença e, neste modelo, ficou protegida." },
  vacinada: { nome: "Pessoa vacinada", curto: "Vacinadas", texto: "Neste modelo simples, não adoece nem transmite. Na vida real, a proteção varia conforme a vacina." },
  barra: { nome: "Gráfico de casos novos", texto: "Cada barra é um dia. A altura mostra quantos casos novos surgiram." },
};
const V = { cam: [0, 7.2, 9.6], olhar: [0, 0.3, -0.4] };
const PASSOS = [
  { titulo: "Uma cidade com 100 pessoas", texto: "É um modelo simples, com dados inventados para treinar. Cinza: suscetível. Vermelho: caso novo. Laranja: caso ativo. Verde: recuperada.", ...V },
  { titulo: "1. Incidência: casos novos", texto: "Acompanhe o contador de casos novos do dia. Como a cidade tem 100 pessoas, o número já é a incidência por 100 habitantes.", ...V },
  { titulo: "2. Prevalência: casos existentes", texto: "Agora conte todos os doentes do dia, novos e antigos. Repare: mesmo quando surgem poucos casos novos, ainda há muita gente doente.", ...V },
  { titulo: "3. A curva epidêmica", texto: "Cada barra é um dia. Os casos sobem, chegam ao pico e caem, porque o agente encontra cada vez menos pessoas suscetíveis.", cam: [0, 3.4, 9], olhar: [0, 1.4, -1.5] },
  { titulo: "4. A mesma cidade, com vacina", texto: "Com 75 pessoas vacinadas (roxo), o agente começa no mesmo lugar, mas quase não encontra para onde ir.", ...V },
];
iniciarFicha({
  partes: PARTES, chips: ["sadia", "nova", "ativa", "curada", "vacinada"], passos: PASSOS,
  rotuloComecar: "Contar os casos ›", girarNoInicio: false, distMin: 4, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    const N = 10, DIAS = 26, DUR = 5, P = (i) => [((i % N) - 4.5) * 0.62, (Math.floor(i / N) - 4.5) * 0.56 + 0.5];
    const sorteio = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    // cada dia, quem está doente pode passar para os vizinhos próximos
    const simular = (vac, chance, semente) => { const r = sorteio(semente), dia = Array(100).fill(-1); dia[44] = 0; if (!vac.has(44)) for (let d = 1; d < DIAS; d++) { const hoje = []; for (let i = 0; i < 100; i++) { if (dia[i] >= 0 || vac.has(i)) continue; let v = 0; for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) { const c = (i % N) + x, l = Math.floor(i / N) + z, j = l * N + c; if (c >= 0 && c < N && l >= 0 && l < N && dia[j] >= 0 && d - dia[j] < DUR) v++; } if (r() < 1 - Math.pow(1 - chance, v)) hoje.push(i); } hoje.forEach((i) => (dia[i] = d)); } return dia; };
    const vac = new Set(), rv = sorteio(77); while (vac.size < 75) { const i = Math.floor(rv() * 100); if (i !== 44) vac.add(i); }
    const S1 = simular(new Set(), 0.2, 11), S2 = simular(vac, 0.2, 11); const novos = (s, d) => s.filter((x) => x === d).length, ativos = (s, d) => s.filter((x) => x >= 0 && d >= x && d - x < DUR).length;
    cena.add(caixa(7.2, 0.12, 6.4, mat(0xdcd6fa), [0, -0.07, 0.5])); for (let k = 0; k < 12; k++) { const s = k % 2 ? 1 : -1, z = -2.3 + Math.floor(k / 2) * 1.12, h = 0.45 + ale(k) * 0.55; cena.add(caixa(0.42, h, 0.6, mat([0xb9b0f2, 0xa7e8d1, 0xffd2a0][k % 3]), [s * 3.28, h / 2, z])); }
    const COR = { sadia: 0xb8b8c6, nova: 0xe01b24, ativa: 0xff9a2e, curada: 0x1c8d70, vacinada: CORES.roxo };
    const mats = Object.fromEntries(Object.entries(COR).map(([k, c]) => [k, mat(c)]));
    const gC = new THREE.CylinderGeometry(0.09, 0.15, 0.36, 14), gB = new THREE.SphereGeometry(0.12, 16, 12);
    const ps = Array.from({ length: 100 }, (_, i) => { const g = grupo(cena), [x, z] = P(i); const a = new THREE.Mesh(gC, mats.sadia), b = new THREE.Mesh(gB, mats.sadia); a.position.y = 0.18; b.position.y = 0.46; g.add(a, b); g.position.set(x, 0, z); marcar(g, "sadia"); return g; });
    const por = (g, e) => { if (g.userData.e === e) return; g.userData.e = e; g.children.forEach((m) => { m.material = mats[e]; m.userData.parte = e; m.userData.emissiveOriginal = 0; }); };
    // gráfico
    const gr = grupo(cena); gr.position.set(-3.1, 0.05, -2.75); const bar = (s, c) => Array.from({ length: DIAS }, (_, d) => { const m = caixa(0.19, 1, 0.19, mat(c), [d * 0.248, 0, 0]); m.userData.h = novos(s, d) * 0.17 + 0.02; gr.add(marcar(m, "barra")); return m; }); const b1 = bar(S1, 0xe01b24), b2 = bar(S2, CORES.roxo); gr.add(caixa(6.5, 0.03, 0.3, mat(0x141414), [3.1, 0, 0]));
    const pD = painel(cena, [-2.2, 2.9, -2.2], "#141414", 0.46), pN = painel(cena, [1.3, 2.9, -2.2], "#C22020", 0.46), pA = painel(cena, [1.3, 2.9, -2.2], "#B05F00", 0.46);
    return {
      animar(dt, passo, t) {
        const vel = passo === 0 ? 0 : 1.25, d = passo === 0 ? 8 : Math.min(DIAS - 1, Math.floor((t * vel) % (DIAS + 6))), s = passo === 4 ? S2 : S1;
        ps.forEach((g, i) => { const x = s[i]; por(g, passo === 4 && vac.has(i) ? "vacinada" : x < 0 || d < x ? "sadia" : d === x ? "nova" : d - x < DUR ? "ativa" : "curada"); if (passo === 0 && i % 10 === 0 && i < 40) por(g, "vacinada"); g.position.y = g.userData.e === "nova" ? 0.12 * Math.abs(Math.sin(t * 7)) : 0; });
        [[b1, passo !== 4 && passo > 0], [b2, passo === 4]].forEach(([l, on]) => l.forEach((m, k) => { m.visible = on && k <= d; m.scale.y = m.userData.h; m.position.y = m.userData.h / 2; })); gr.visible = passo > 0;
        [pD, pN, pA].forEach((p) => p.ver(false)); if (passo > 0) { pD.ver(true); pD.texto(`dia ${d + 1}`); if (passo === 2) { pA.ver(true); pA.texto(`doentes agora: ${ativos(s, d)}`); } else { pN.ver(true); pN.texto(`casos novos: ${novos(s, d)}`); } }
      },
    };
  },
});
