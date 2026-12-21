// Ficha interativa: núcleo, carioteca, cromatina, condensação do cromossomo, cariótipo e síntese de proteínas
import { iniciarFicha, CORES, suave, limitar } from "./palco.js";
import { rotulo, tubo } from "./rotulos.js";

const PARTES = {
  carioteca: { nome: "Carioteca", curto: "Carioteca", texto: "Envoltório nuclear formado por duas membranas, com muitos poros." },
  poro: { nome: "Poros nucleares", curto: "Poros", texto: "Controlam a passagem de substâncias: RNA sai para o citoplasma e proteínas entram no núcleo." },
  cromatina: { nome: "Cromatina", curto: "Cromatina", texto: "DNA enrolado em proteínas (histonas). Fica descondensada quando a célula não está se dividindo." },
  nucleolo: { nome: "Nucléolo", curto: "Nucléolo", texto: "Região densa, sem membrana, onde se produz o RNA ribossômico e se montam as subunidades dos ribossomos." },
  nucleoplasma: { nome: "Nucleoplasma", texto: "Líquido que preenche o núcleo, onde ficam a cromatina e o nucléolo." },
  cromossomo: { nome: "Cromossomo duplicado", texto: "Na divisão celular, a cromatina se condensa. Cada cromossomo duplicado tem duas cromátides-irmãs unidas pelo centrômero." },
  centromero: { nome: "Centrômero", texto: "Região que une as cromátides-irmãs. Sua posição ajuda a classificar os cromossomos." },
  cariotipo: { nome: "Cariótipo humano", texto: "46 cromossomos organizados em 23 pares de homólogos: 22 pares de autossomos e 1 par sexual (XX ou XY)." },
  rnam: { nome: "RNA mensageiro", texto: "Cópia de um gene feita no núcleo (transcrição). Sai pelos poros e leva a mensagem até os ribossomos." },
  ribossomo: { nome: "Ribossomo", texto: "Lê o RNAm de três em três bases (códons) e une os aminoácidos na ordem certa (tradução)." },
  proteina: { nome: "Proteína", texto: "Cadeia de aminoácidos formada na tradução." },
};

const PASSOS = [
  { titulo: "O núcleo", texto: "O núcleo aberto, como num corte. Toque na carioteca, nos poros, na cromatina e no nucléolo.", cam: [0, 3, 10], olhar: [0, 0, 0] },
  { titulo: "1. Carioteca e poros", texto: "O núcleo é envolvido por duas membranas, a carioteca, cheia de poros. Por eles, o RNA sai para o citoplasma e proteínas entram.", cam: [3.5, 3, 7], olhar: [1.5, 0.8, 0] },
  { titulo: "2. Cromatina e nucléolo", texto: "Dentro, a cromatina (DNA + histonas) fica espalhada e descondensada. O nucléolo produz o RNA dos ribossomos.", cam: [0, 1.5, 6], olhar: [0, 0, 0] },
  { titulo: "3. O cromossomo se condensa", texto: "Quando a célula vai se dividir, a cromatina, já duplicada, se enrola e se condensa. Aparecem os cromossomos, cada um com duas cromátides-irmãs unidas pelo centrômero.", cam: [0, 1, 9.5], olhar: [0, 0.3, 0] },
  { titulo: "4. O cariótipo", texto: "Organizando os cromossomos de uma célula humana por pares e tamanhos, temos o cariótipo: 46 cromossomos, ou 23 pares.", cam: [0, 0, 13], olhar: [0, 0, 0] },
  { titulo: "5. Do gene à proteína", texto: "Um gene é transcrito em RNA mensageiro, que sai pelo poro. No citoplasma, o ribossomo lê o RNAm e une aminoácidos: forma-se a proteína.", cam: [3, 2, 9], olhar: [3, 0, 0] },
];

iniciarFicha({
  partes: PARTES,
  chips: ["carioteca", "poro", "cromatina", "nucleolo"],
  passos: PASSOS,
  envolventes: ["carioteca"],
  soBotao: ["nucleoplasma"],
  rotuloComecar: "Abrir o núcleo ›",
  distMin: 2.5, distMax: 28,
  construir({ THREE, cena, mat, marcar }) {
    const mCar = mat(0x9a8cff, { side: THREE.DoubleSide, transparent: true, opacity: 0.55 }), mPoro = mat(CORES.preto), mCro = mat(0xe5484d), mNuo = mat(CORES.roxoEsc);
    const nuc = new THREE.Group(); cena.add(nuc);
    // duas membranas (meia esfera aberta para a frente)
    for (const r of [2.4, 2.25]) nuc.add(marcar(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32, Math.PI, Math.PI * 1.25, 0, Math.PI), mCar), "carioteca"));
    // poros
    const poros = [];
    for (let i = 0; i < 26; i++) {
      const phi = Math.PI + Math.random() * Math.PI * 1.25, th = 0.25 + Math.random() * (Math.PI - 0.5);
      const v = new THREE.Vector3(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th));
      const p = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.05, 8, 16), mPoro);
      p.position.copy(v.clone().multiplyScalar(2.33)); p.lookAt(v.clone().multiplyScalar(5));
      nuc.add(marcar(p, "poro")); poros.push(p);
    }
    // cromatina: fios emaranhados
    const fios = new THREE.Group(); nuc.add(fios);
    for (let f = 0; f < 6; f++) {
      const pts = []; let p = new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 1.5);
      for (let i = 0; i < 26; i++) { p = p.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 0.7)); if (p.length() > 1.8) p.setLength(1.5); pts.push(p); }
      fios.add(marcar(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.035, 6), mCro), "cromatina"));
    }
    const nuo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), mNuo); nuo.position.set(0.5, 0.3, -0.3); nuc.add(marcar(nuo, "nucleolo"));
    const plasma = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), mat(0xd8d2ff, { transparent: true, opacity: 0.12, depthWrite: false })); nuc.add(marcar(plasma, "nucleoplasma"));

    // cromossomo duplicado
    const cromo = new THREE.Group(); cena.add(cromo);
    const mCr2 = mat(0xe5484d, { emissive: 0x3a0a0b });
    for (const s of [-1, 1]) for (const d of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, d > 0 ? 1.2 : 1.7, 8, 16), mCr2);
      b.position.set(s * 0.32, d * (d > 0 ? 0.9 : 1.15), 0);
      cromo.add(marcar(b, "cromossomo"));
    }
    const cen = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), mat(CORES.menta, { emissive: 0x0f3b2f })); cromo.add(marcar(cen, "centromero"));
    const rCrom = [rotulo("cromátides-irmãs", { cor: "#E5484D", altura: 0.4 }), rotulo("centrômero", { cor: "#1C8D70", altura: 0.4 })];
    rCrom[0].position.set(0, 2.9, 0); rCrom[1].position.set(1.9, 0, 0); rCrom.forEach((r) => cromo.add(r));

    // cariótipo: 23 pares
    const car = new THREE.Group(); cena.add(car);
    const mPar = mat(0xe5484d), mSex = mat(CORES.roxo);
    for (let i = 0; i < 23; i++) {
      const col = i % 8, lin = Math.floor(i / 8), h = 1.3 - i * 0.04;
      for (const s of [-1, 1]) {
        const altura = i === 22 && s === 1 ? 0.6 : h;
        const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, altura, 6, 10), i === 22 ? mSex : mPar);
        c.position.set(-6 + col * 1.7 + s * 0.2, 2.6 - lin * 2.6 - (h - altura) / 2, 0);
        car.add(marcar(c, "cariotipo"));
      }
    }
    const rCar = rotulo("46 cromossomos = 23 pares", { cor: "#3815E8", altura: 0.55 }); rCar.position.set(0, 4.4, 0); car.add(rCar);
    const rXY = rotulo("XY", { cor: "#3815E8", altura: 0.4 }); rXY.position.set(4.2, -4, 0); car.add(rXY);

    // RNAm, ribossomo e proteína
    const sint = new THREE.Group(); cena.add(sint);
    const rnaPts = []; for (let i = 0; i <= 40; i++) rnaPts.push(new THREE.Vector3(1.2 + i * 0.16, Math.sin(i * 0.5) * 0.12, 0));
    const rna = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rnaPts), 80, 0.05, 6), mat(0x4aa3ff)); sint.add(marcar(rna, "rnam"));
    const rib = new THREE.Group(); sint.add(rib);
    const sub1 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 14), mat(CORES.roxoEsc)); sub1.scale.set(1, 0.7, 0.9); sub1.position.y = 0.32; rib.add(marcar(sub1, "ribossomo"));
    const sub2 = new THREE.Mesh(new THREE.SphereGeometry(0.33, 20, 14), mat(CORES.roxoEsc)); sub2.scale.set(1, 0.6, 0.9); sub2.position.y = -0.22; rib.add(marcar(sub2, "ribossomo"));
    const cores = [0xf2c94c, CORES.menta, CORES.laranja, 0xff7eb6, 0x9a6cff, 0x4aa3ff];
    const aas = Array.from({ length: 12 }, (_, i) => { const a = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 9), mat(cores[i % 6])); sint.add(marcar(a, "proteina")); return a; });
    const rSint = [rotulo("RNAm", { cor: "#2C7BD6", altura: 0.38 }), rotulo("ribossomo", { cor: "#2509B0", altura: 0.38 })];
    rSint[0].position.set(6.6, 0.5, 0); sint.add(rSint[0]); rib.add(rSint[1]); rSint[1].position.y = -1;
    const nucS = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 20), mat(0x9a8cff, { transparent: true, opacity: 0.4 })); sint.add(marcar(nucS, "carioteca"));

    return {
      animar(dt, passo, t) {
        nuc.visible = passo <= 2;
        fios.visible = passo <= 2;
        poros.forEach((p) => { if (!p.material.userData.clonado) { p.material = p.material.clone(); p.material.userData.clonado = true; } if (passo === 1) p.material.emissive.setHex(Math.sin(t * 4) > 0 ? 0x3815e8 : 0); else if (passo !== 0) p.material.emissive.setHex(0); });
        cromo.visible = passo === 3;
        if (passo === 3) { const s = suave(limitar(t / 1.8)); cromo.scale.setScalar(0.2 + 0.8 * s); cromo.rotation.y = (1 - s) * 6 + Math.sin(t * 0.5) * 0.3; }
        car.visible = passo === 4;
        sint.visible = passo === 5;
        if (passo === 5) {
          const s = (t % 7) / 7, x = 1.6 + suave(limitar(s / 0.85)) * 5;
          rib.position.set(x, 0, 0);
          const n = Math.floor(limitar(s / 0.85) * 12);
          aas.forEach((a, i) => { a.visible = i < n; const k = n - i; a.position.set(x - 0.15 - Math.min(k, 3) * 0.05, 0.8 + k * 0.28, Math.sin(k) * 0.15); });
        }
        if (passo === 2) nuo.scale.setScalar(1 + 0.08 * Math.sin(t * 3));
      },
    };
  },
});
