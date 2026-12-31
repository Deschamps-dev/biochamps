// Ficha interativa: cadeia de transmissão com poucos e com muitos vacinados
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { esfera, grupo, nome, cilindro, pessoa, tubinho, ale, painel, caixa } from "./formas.js";

const PARTES = {
  suscetivel: { nome: "Pessoa não vacinada", curto: "Não vacinada", texto: "Pode ser infectada e passar o vírus adiante." },
  vacinada: { nome: "Pessoa vacinada", curto: "Vacinada", texto: "Tem anticorpos e células de memória. Neste modelo simples, ela interrompe a cadeia." },
  bebe: { nome: "Quem não pode se vacinar", curto: "Não pode se vacinar", texto: "Bebês muito novos e algumas pessoas com baixa imunidade dependem da proteção de quem está em volta." },
  virus: { nome: "Vírus", texto: "Passa de pessoa a pessoa pelos contatos." },
  contato: { nome: "Contatos", texto: "As linhas mostram quem convive com quem. É por elas que o vírus circula." },
};
const V = { cam: [0, 8, 8.2], olhar: [0, 0.5, 0] };
const PASSOS = [
  { titulo: "Uma comunidade", texto: "As linhas são os contatos do dia a dia. No centro, em amarelo, um bebê que ainda não tem idade para a vacina. Toque nas pessoas.", ...V },
  { titulo: "1. Poucos vacinados", texto: "Só 4 de 24 pessoas se vacinaram. O vírus acha caminho por quase toda a comunidade e chega ao bebê.", ...V },
  { titulo: "2. Quase todos vacinados", texto: "Agora são 21 de 24. O vírus entra pelo mesmo lugar, encontra pessoas protegidas e a cadeia se quebra.", ...V },
  { titulo: "3. O escudo ao redor", texto: "Ninguém vacinou o bebê. Ele está protegido porque quem convive com ele não passa o vírus. Isso é imunidade coletiva.", cam: [0, 4.6, 4.6], olhar: [0, 0.4, 0] },
  { titulo: "4. Quando a cobertura cai", texto: "Com 12 de 24 vacinados, sobram caminhos. A doença que parecia sumida volta, como aconteceu com o sarampo no Brasil em 2018.", ...V },
];
iniciarFicha({
  partes: PARTES, chips: ["suscetivel", "vacinada", "bebe", "virus", "contato"], passos: PASSOS,
  rotuloComecar: "Soltar o vírus ›", girarNoInicio: false, distMin: 4, distMax: 24,
  construir({ THREE, cena, mat, marcar }) {
    // 25 lugares em 3 anéis: centro, 8 e 16
    const L = [[0, 0]]; for (let i = 0; i < 8; i++) L.push([Math.cos(i * Math.PI / 4) * 1.55, Math.sin(i * Math.PI / 4) * 1.55]); for (let i = 0; i < 16; i++) L.push([Math.cos(i * Math.PI / 8) * 3.05, Math.sin(i * Math.PI / 8) * 3.05]);
    const viz = L.map(() => []), liga = (a, b) => { viz[a].push(b); viz[b].push(a); }; for (let i = 0; i < 8; i++) { liga(0, 1 + i); liga(1 + i, 1 + ((i + 1) % 8)); liga(1 + i, 9 + i * 2); liga(1 + i, 9 + ((i * 2 + 1) % 16)); } for (let i = 0; i < 16; i++) liga(9 + i, 9 + ((i + 1) % 16));
    cena.add(cilindro(3.9, 3.9, 0.1, mat(0xdcd6fa), [0, -0.06, 0], 60)); const lin = grupo(cena), mL = mat(0x8f86d8); viz.forEach((l, a) => l.forEach((b) => { if (b > a) lin.add(tubinho([[L[a][0], 0.03, L[a][1]], [(L[a][0] + L[b][0]) / 2, 0.03, (L[a][1] + L[b][1]) / 2], [L[b][0], 0.03, L[b][1]]], 0.022, mL, false, 4)); })); marcar(lin, "contato");
    const INI = 11, cen = { 0: [2, 4, 6, 10, 14, 17, 20, 23], 1: [3, 7, 15, 22], 2: L.map((_, i) => i).filter((i) => i && ![INI, 18, 24].includes(i)), 4: [1, 4, 6, 7, 9, 13, 16, 18, 19, 21, 23, 24] };
    cen[3] = cen[2];
    // ordem em que o vírus chega a cada pessoa (busca em largura)
    const chega = Object.fromEntries(Object.entries(cen).map(([k, v]) => { const d = Array(25).fill(Infinity), pai = [], f = [INI]; d[INI] = 0; while (f.length) { const a = f.shift(); viz[a].forEach((b) => { if (!v.includes(b) && d[b] === Infinity) { d[b] = d[a] + 1; pai[b] = a; f.push(b); } }); } return [k, { d, pai }]; }));
    const pele = [0xc98d63, 0x8a5a3a, 0xe8b98f, 0x6b4226]; const gente = L.map(([x, z], i) => { const g = pessoa(mat, 0xb8b8c6, pele[i % 4]); g.scale.setScalar(i ? 0.52 : 0.36); g.position.set(x, 0, z); cena.add(g); marcar(g, i ? "suscetivel" : "bebe"); const e = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 10, 40), mat(CORES.menta, { emissive: 0x0a7a50 })); e.rotation.x = Math.PI / 2; e.position.set(x, 0.05, z); cena.add(e); g.userData.anel = e; return g; });
    const vir = L.map(([x, z], i) => { const g = grupo(cena); const m = mat(0xe01b24, { emissive: 0x440508 }); g.add(esfera(0.13, m, [0, 0, 0], [1, 1, 1], 16)); for (let k = 0; k < 14; k++) { const a = k * 2.4, y = 1 - 2 * (k + 0.5) / 14, r = Math.sqrt(1 - y * y); g.add(esfera(0.032, m, [Math.cos(a) * r * 0.18, y * 0.18, Math.sin(a) * r * 0.18], [1, 1, 1], 6)); } return marcar(g, "virus"); });
    const bar = Array.from({ length: 8 }, (_, i) => { const m = caixa(0.1, 0.55, 0.62, mat(CORES.menta, { transparent: true, opacity: 0.45, emissive: 0x0a7a50 }), [Math.cos(i * Math.PI / 4) * 0.85, 0.4, Math.sin(i * Math.PI / 4) * 0.85]); m.rotation.y = -i * Math.PI / 4; cena.add(m); return m; });
    const p1 = painel(cena, [0, 3.0, -2.6], "#C22020", 0.46), alto = (i) => (i ? 1.25 : 0.95);
    return {
      animar(dt, passo, t) {
        const v = cen[passo], { d, pai } = chega[passo], tt = passo === 0 ? -1 : passo === 3 ? 99 : (t % 14) / 1.5; let n = 0;
        gente.forEach((g, i) => { const vac = v.includes(i), inf = passo > 0 && d[i] + (i === INI ? 0 : 0.0) <= tt; if (inf) n++; g.userData.roupa.color.setHex(i === 0 && !inf ? 0xffd21f : inf ? 0xe01b24 : vac ? CORES.roxo : 0xb8b8c6); g.userData.anel.visible = vac; g.traverse((o) => { if (o.isMesh) o.userData.parte = i === 0 ? "bebe" : vac ? "vacinada" : "suscetivel"; }); });
        vir.forEach((g, i) => { const di = d[i]; g.rotation.y += dt; if (passo === 0) { g.visible = i === INI; g.position.set(L[i][0] * 1.12, 1.5, L[i][1] * 1.12); return; } g.visible = di !== Infinity && tt > di - 1 && !(i === INI && tt < 0); if (!g.visible) return; const q = i === INI ? 1 : suave(limitar(tt - di + 1)), a = i === INI ? i : pai[i]; g.position.set(L[a][0] + (L[i][0] - L[a][0]) * q, alto(i) + 0.35 * Math.sin(Math.PI * q), L[a][1] + (L[i][1] - L[a][1]) * q); });
        bar.forEach((m, i) => { m.visible = passo === 3; m.material.opacity = 0.3 + 0.2 * Math.sin(t * 2.5 + i); });
        p1.ver(passo > 0); if (passo > 0) p1.texto(n === 1 ? "1 pessoa infectada" : `${n} pessoas infectadas`);
      },
    };
  },
});
