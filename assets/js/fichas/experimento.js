// Ficha interativa: experimento controlado (a luz e o feijoeiro)
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";

const PARTES = {
  controle: { nome: "Grupo controle", curto: "Grupo controle", texto: "Vaso que fica nas condições normais, com luz. Serve de referência para comparar com o grupo experimental." },
  experimental: { nome: "Grupo experimental", curto: "Grupo experimental", texto: "Vaso que recebe a mudança que está sendo testada: fica sem luz, dentro de uma caixa escura." },
  caixa: { nome: "Caixa escura", curto: "Caixa escura", texto: "Tira a luz do grupo experimental. A luz é a variável testada: a única diferença entre os dois vasos." },
  lampada: { nome: "Lâmpada", curto: "Lâmpada", texto: "Fornece luz ao grupo controle." },
  solo: { nome: "Solo, água e sementes", curto: "Solo e água", texto: "Iguais nos dois vasos: mesmo solo, mesma rega, mesma variedade de feijão e mesma temperatura. São as condições mantidas constantes." },
};

const PASSOS = [
  { titulo: "Um experimento controlado", texto: "Vamos testar uma pergunta como os cientistas fazem. Gire a bancada com o dedo e toque nas partes.", cam: [0, 3.6, 9.4], olhar: [0, 1.5, 0] },
  { titulo: "1. Observação e problema", texto: "Um estudante percebe que as plantas perto da janela parecem mais verdes e firmes. Surge a pergunta: a luz influencia o crescimento do feijoeiro?", cam: [-1.5, 2.6, 6.5], olhar: [0, 0.7, 0] },
  { titulo: "2. Hipótese", texto: "Uma explicação possível e testável: a luz é necessária para o feijoeiro crescer verde e firme.", cam: [1.5, 2.8, 6.8], olhar: [0, 0.8, 0] },
  { titulo: "3. Dedução", texto: "Se a hipótese estiver certa, então os feijoeiros que crescerem no escuro vão ficar diferentes dos que crescerem na luz.", cam: [0, 2.4, 7.2], olhar: [0, 0.8, 0] },
  { titulo: "4. Teste", texto: "Dois vasos iguais: mesmo solo, mesma água, mesma variedade de feijão e mesma temperatura. Só a luz muda: o grupo controle fica na luz e o grupo experimental, numa caixa escura.", cam: [0, 3.4, 8.8], olhar: [0, 1.2, 0] },
  { titulo: "5. Resultado", texto: "Cerca de uma semana depois: na luz, o feijoeiro está verde e firme. No escuro, ficou amarelado, fino e mais comprido. Esse efeito se chama estiolamento.", cam: [0, 3.2, 8.6], olhar: [0, 1.6, 0] },
  { titulo: "6. Conclusão", texto: "O resultado confirma a previsão, e a hipótese é aceita. Ela continua provisória: para ter mais confiança, o experimento deve ser repetido com mais vasos.", cam: [3.5, 3.4, 8], olhar: [0, 1.5, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["controle", "experimental", "caixa", "lampada", "solo"],
  passos: PASSOS,
  rotuloComecar: "Fazer o experimento ›",
  distMin: 4, distMax: 20,
  construir({ THREE, cena, mat, marcar }) {
    // bancada
    const bancada = new THREE.Mesh(new THREE.BoxGeometry(8, 0.3, 3.6), mat(0xead9c2, { roughness: 0.8 }));
    bancada.position.y = -0.15;
    cena.add(bancada);

    function placa(texto, cor) {
      const c = document.createElement("canvas");
      c.width = 512; c.height = 128;
      const g = c.getContext("2d");
      g.fillStyle = cor; g.beginPath(); g.roundRect(4, 4, 504, 120, 40); g.fill();
      g.fillStyle = "#fff"; g.font = "800 58px Archivo, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(texto, 256, 68);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.48), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      return m;
    }

    function vaso(x) {
      const grupo = new THREE.Group();
      const perfil = [new THREE.Vector2(0, 0), new THREE.Vector2(0.55, 0), new THREE.Vector2(0.75, 1.0), new THREE.Vector2(0.82, 1.0), new THREE.Vector2(0.82, 1.12), new THREE.Vector2(0.7, 1.12), new THREE.Vector2(0.64, 0.95)];
      const corpo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 40), mat(0xc4673a, { roughness: 0.75, side: THREE.DoubleSide }));
      grupo.add(corpo);
      const solo = new THREE.Mesh(new THREE.CircleGeometry(0.66, 40), mat(0x5a3b22, { roughness: 1 }));
      solo.rotation.x = -Math.PI / 2;
      solo.position.y = 0.98;
      grupo.add(solo);
      grupo.position.x = x;
      cena.add(grupo);
      return { grupo, corpo, solo };
    }

    function planta(x, verde) {
      const grupo = new THREE.Group();
      const corCaule = verde ? 0x3f9b4f : 0xd9cf8a;
      const corFolha = verde ? 0x2f8f45 : 0xe7dc8c;
      const caule = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10), mat(corCaule, { roughness: 0.6 }));
      grupo.add(caule);
      const folhas = new THREE.Group();
      for (const lado of [-1, 1]) {
        const f = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), mat(corFolha, { roughness: 0.55 }));
        f.scale.set(0.34, 0.05, 0.2);
        f.position.set(lado * 0.3, 0, 0);
        f.rotation.z = lado * 0.35;
        folhas.add(f);
      }
      grupo.add(folhas);
      grupo.position.set(x, 0.98, 0);
      cena.add(grupo);
      return { grupo, caule, folhas };
    }

    const vC = vaso(-1.9), vE = vaso(1.9);
    const pC = planta(-1.9, true), pE = planta(1.9, false);
    const placaC = placa("CONTROLE", "#1C8D70"); placaC.position.set(-1.9, 0.45, 0.95); cena.add(placaC);
    const placaE = placa("EXPERIMENTAL", "#3815E8"); placaE.position.set(1.9, 0.45, 0.95); cena.add(placaE);
    for (const p of [placaC, placaE]) p.rotation.x = -0.12;

    // lâmpada sobre o controle
    const lampada = new THREE.Group();
    const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 6), mat(CORES.preto));
    fio.position.y = 0.95;
    const cupula = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.4, 28, 1, true), mat(CORES.roxoEsc, { side: THREE.DoubleSide }));
    cupula.position.y = 0.2;
    const bulboMat = mat(0xfff2b0, { emissive: 0x000000 });
    const bulbo = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), bulboMat);
    lampada.add(fio, cupula, bulbo);
    lampada.position.set(-1.9, 3.7, 0);
    cena.add(lampada);
    const luzMat = new THREE.MeshBasicMaterial({ color: 0xfff3a6, transparent: true, opacity: 0, depthWrite: false });
    const feixe = new THREE.Mesh(new THREE.ConeGeometry(1.05, 2.6, 32, 1, true), luzMat);
    feixe.position.set(-1.9, 2.3, 0);
    cena.add(feixe);
    const luz = new THREE.PointLight(0xffe9a0, 0, 6);
    luz.position.set(-1.9, 3.4, 0.2);
    cena.add(luz);

    // caixa escura do grupo experimental
    const caixaMat = mat(0x22183f, { transparent: true, opacity: 0.93, roughness: 0.9 });
    const caixa = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.4, 2.1), caixaMat);
    caixa.position.set(1.9, 7, 0);
    cena.add(caixa);

    marcar(vC.corpo, "controle"); marcar(pC.grupo, "controle"); marcar(placaC, "controle");
    marcar(vE.corpo, "experimental"); marcar(pE.grupo, "experimental"); marcar(placaE, "experimental");
    marcar(caixa, "caixa"); marcar(lampada, "lampada"); marcar(vC.solo, "solo"); marcar(vE.solo, "solo");

    const est = { cresc: 0.12, caixaY: 7, caixaOp: 0.93, luz: 0 };
    function formar(p, g, escuro) {
      // no escuro: caule mais comprido e fino, folhas pequenas
      const altura = 0.12 + g * (escuro ? 1.9 : 1.3);
      const raio = escuro ? 0.035 : 0.06 + 0.02 * g;
      p.caule.scale.set(raio, altura, raio);
      p.caule.position.y = altura / 2;
      p.folhas.position.y = altura;
      p.folhas.scale.setScalar(Math.max(0.05, g * (escuro ? 0.45 : 1)));
      p.grupo.rotation.z = escuro ? -0.08 * g : 0;
    }

    return {
      animar(dt, passo, t, k) {
        const alvo = {
          cresc: passo === 0 ? 1 : passo >= 5 ? limitar(t / 3) : 0.04,
          caixaY: passo === 4 ? 1.7 : passo === 0 ? 7 : passo >= 5 ? 6 : 7,
          caixaOp: passo === 4 ? 0.93 : passo >= 5 ? 0 : 0.93,
          luz: passo === 0 || passo >= 4 ? 1 : 0,
        };
        // o crescimento do passo 5 acompanha o tempo; nos outros passos, suaviza
        est.cresc = passo >= 5 ? suave(alvo.cresc) : est.cresc + (alvo.cresc - est.cresc) * k;
        for (const c of ["caixaY", "caixaOp", "luz"]) est[c] += (alvo[c] - est[c]) * k;
        formar(pC, est.cresc, false);
        formar(pE, est.cresc, true);
        caixa.position.y = est.caixaY;
        caixaMat.opacity = est.caixaOp;
        caixa.visible = est.caixaOp > 0.03 && est.caixaY < 6.2;
        bulboMat.emissive.setRGB(est.luz, est.luz * 0.85, est.luz * 0.4);
        luzMat.opacity = 0.18 * est.luz;
        luz.intensity = 6 * est.luz;
        feixe.visible = est.luz > 0.02;
      },
    };
  },
});
