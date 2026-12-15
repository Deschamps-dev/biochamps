// Ficha interativa: Bacteriófago em 3D (modelo, partes e infecção passo a passo)
import * as THREE from "three";
import { OrbitControls } from "three/addons/OrbitControls.js";

const ROXO = 0x3815e8, VERDE = 0x1c8d70;

const PARTES = {
  capsideo: { nome: "Capsídeo (cabeça)", texto: "Cápsula de proteínas em forma de icosaedro (20 faces). Guarda e protege o material genético do vírus." },
  dna: { nome: "DNA viral", texto: "O material genético do bacteriófago. É ele que entra na bactéria e comanda a produção de novos vírus." },
  colar: { nome: "Colar", texto: "Liga a cabeça à cauda." },
  bainha: { nome: "Bainha contrátil (cauda)", texto: "Tubo de proteínas que se contrai como uma mola e empurra o tubo interno através da parede da bactéria." },
  placa: { nome: "Placa basal", texto: "Base da cauda. Prende o vírus na superfície da bactéria." },
  fibras: { nome: "Fibras da cauda", texto: "Reconhecem e se ligam aos receptores da parede bacteriana. É a etapa de adsorção (ancoragem)." },
  bacteria: { nome: "Bactéria hospedeira", texto: "A célula que o bacteriófago infecta. Sem ela, o vírus não consegue se reproduzir." },
};

const PASSOS = [
  { titulo: "O bacteriófago", texto: "Vírus que infecta bactérias. Gire o modelo com o dedo e toque nas partes para conhecê-las." },
  { titulo: "1. Adsorção", texto: "As fibras da cauda reconhecem receptores na parede da bactéria e o vírus se prende a ela." },
  { titulo: "2. Penetração", texto: "A bainha se contrai e o vírus injeta só o seu DNA. O capsídeo fica do lado de fora." },
  { titulo: "3. Replicação", texto: "O DNA viral assume o controle da célula, que passa a fabricar cópias do DNA e proteínas do vírus." },
  { titulo: "4. Montagem", texto: "As peças se juntam e formam dezenas de novos bacteriófagos dentro da bactéria." },
  { titulo: "5. Lise e liberação", texto: "A bactéria se rompe (lise) e os novos vírus saem para infectar outras células." },
];

// ---------- Cena ----------
const palco = document.getElementById("f3d-palco");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
palco.prepend(renderer.domElement);

const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(4.2, 2.2, 6.2);
const controles = new OrbitControls(camera, renderer.domElement);
controles.enableDamping = true;
controles.enablePan = false;
controles.minDistance = 3.5;
controles.maxDistance = 24;
controles.target.set(0, 0.4, 0);
controles.autoRotate = true;
controles.autoRotateSpeed = 1.2;

cena.add(new THREE.HemisphereLight(0xffffff, 0xd8d4ff, 1.6));
const sol = new THREE.DirectionalLight(0xffffff, 2.2);
sol.position.set(4, 8, 5);
cena.add(sol);
const contra = new THREE.DirectionalLight(0x3efffb, 0.8);
contra.position.set(-5, 2, -4);
cena.add(contra);

const mat = (cor, extra = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.45, metalness: 0.05, ...extra });
const clicaveis = [];
function marcar(obj, parte) {
  obj.traverse((o) => { if (o.isMesh) { o.userData.parte = parte; clicaveis.push(o); } });
  return obj;
}

// ---------- Bacteriófago ----------
function criarFago({ simples = false } = {}) {
  const fago = new THREE.Group();
  const corpo = new THREE.Group(); // cabeça + colar (desce quando a bainha contrai)
  fago.add(corpo);

  const cabecaMat = mat(ROXO, { transparent: true, opacity: 0.92, flatShading: true });
  const cabeca = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), cabecaMat);
  cabeca.scale.set(1, 1.25, 1);
  cabeca.position.y = 1.85;
  corpo.add(cabeca);
  if (!simples) {
    const arestas = new THREE.LineSegments(new THREE.EdgesGeometry(cabeca.geometry), new THREE.LineBasicMaterial({ color: 0x3efffb }));
    cabeca.add(arestas);
  }

  const colar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 24), mat(0x2509b0));
  colar.position.y = 0.88;
  corpo.add(colar);

  // DNA enrolado dentro da cabeça
  let dna = null;
  if (!simples) {
    const pts = [];
    for (let i = 0; i < 140; i++) {
      const t = i / 139;
      const a = t * Math.PI * 14;
      const r = 0.42 * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.02));
      pts.push(new THREE.Vector3(Math.cos(a) * r, 1.3 + t * 1.15, Math.sin(a) * r));
    }
    dna = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.035, 6), mat(0xe5484d, { emissive: 0x5a0a0c }));
    corpo.add(dna);
  }

  // bainha (anéis) e tubo interno
  const bainha = new THREE.Group();
  const anelGeo = new THREE.TorusGeometry(0.2, 0.075, 10, 24);
  for (let i = 0; i < 12; i++) {
    const anel = new THREE.Mesh(anelGeo, mat(VERDE));
    anel.rotation.x = Math.PI / 2;
    anel.position.y = i * 0.13;
    bainha.add(anel);
  }
  bainha.position.y = -0.7;
  fago.add(bainha);
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.7, 16), mat(0xb8f5df));
  tubo.position.y = 0;
  fago.add(tubo);

  const placa = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 6), mat(0x2509b0, { flatShading: true }));
  placa.position.y = -0.85;
  fago.add(placa);

  const fibras = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    const curva = new THREE.CatmullRomCurve3([
      new THREE.Vector3(c * 0.35, -0.85, s * 0.35),
      new THREE.Vector3(c * 1.0, -0.6, s * 1.0),
      new THREE.Vector3(c * 1.35, -1.55, s * 1.35),
    ], false, "catmullrom", 0.1);
    fibras.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 24, 0.04, 6), mat(0x141414)));
  }
  fago.add(fibras);

  if (!simples) {
    marcar(cabeca, "capsideo"); marcar(dna, "dna"); marcar(colar, "colar");
    marcar(bainha, "bainha"); marcar(tubo, "bainha"); marcar(placa, "placa"); marcar(fibras, "fibras");
  }
  return { fago, corpo, cabeca, cabecaMat, dna, bainha, tubo, placa, fibras };
}

const F = criarFago();
cena.add(F.fago);

// ---------- Bactéria (aparece na animação) ----------
const bacteria = new THREE.Group();
const bactMat = mat(0xf2b766, { transparent: true, opacity: 1, roughness: 0.7 });
const bactCorpo = new THREE.Mesh(new THREE.CapsuleGeometry(1.7, 4.2, 12, 32), bactMat);
bactCorpo.rotation.z = Math.PI / 2;
bacteria.add(bactCorpo);
bacteria.position.y = -3.3;
bacteria.visible = false;
cena.add(bacteria);
marcar(bactCorpo, "bacteria");

// DNA injetado (cresce do tubo para dentro da bactéria)
const curvaInjecao = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, -0.9, 0), new THREE.Vector3(0, -1.7, 0), new THREE.Vector3(0.6, -2.6, 0.3),
  new THREE.Vector3(-0.5, -3.2, -0.4), new THREE.Vector3(0.9, -3.6, 0.2), new THREE.Vector3(-0.8, -3.9, 0.3),
]);
const dnaInjetadoGeo = new THREE.TubeGeometry(curvaInjecao, 200, 0.045, 6);
const dnaInjetado = new THREE.Mesh(dnaInjetadoGeo, mat(0xe5484d, { emissive: 0x5a0a0c }));
dnaInjetado.geometry.setDrawRange(0, 0);
cena.add(dnaInjetado);

// cópias de DNA e novos vírus dentro da bactéria
const copias = new THREE.Group();
for (let i = 0; i < 14; i++) {
  const pts = [];
  for (let j = 0; j < 6; j++) pts.push(new THREE.Vector3((Math.random() - 0.5) * 0.9, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6));
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.035, 5), mat(0xe5484d, { emissive: 0x5a0a0c }));
  m.position.set((Math.random() - 0.5) * 4.6, -3.3 + (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.6);
  copias.add(m);
}
copias.visible = false;
cena.add(copias);

const novos = new THREE.Group();
for (let i = 0; i < 12; i++) {
  const { fago } = criarFago({ simples: true });
  fago.scale.setScalar(0.22);
  const p = new THREE.Vector3((Math.random() - 0.5) * 4.4, -3.3 + (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.4);
  fago.position.copy(p);
  fago.userData.base = p.clone();
  fago.userData.dir = new THREE.Vector3(p.x * 0.6, (Math.random() - 0.2) * 1.5, (Math.random() - 0.5) * 2.5).normalize();
  fago.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
  novos.add(fago);
}
novos.visible = false;
cena.add(novos);

// ---------- Estado de cada passo ----------
const alvo = { fagoY: 0, contracao: 0, injecao: 0, bact: 0, bactOpac: 1, copias: 0, novos: 0, lise: 0, cam: new THREE.Vector3(6.5, 3.3, 9.6), olhar: new THREE.Vector3(0, 0.4, 0) };
const atual = { ...alvo, cam: alvo.cam.clone(), olhar: alvo.olhar.clone() };

function definirPasso(i) {
  // no celular em pé a câmera fica mais longe para o modelo caber inteiro
  const afast = camera.aspect < 0.8 ? 1.7 : camera.aspect < 1.3 ? 1.45 : 1;
  const v = (cam, olhar) => {
    alvo.olhar.set(...olhar);
    alvo.cam.set(...cam).sub(alvo.olhar).multiplyScalar(afast).add(alvo.olhar);
  };
  Object.assign(alvo, { fagoY: 0, contracao: 0, injecao: 0, bact: 0, bactOpac: 1, copias: 0, novos: 0, lise: 0 });
  if (i === 0) v([3.5, 1.8, 5.2], [0, 0.4, 0]);
  if (i >= 1) { alvo.bact = 1; alvo.fagoY = 0; v([5, 1.5, 8.5], [0, -1.2, 0]); }
  if (i === 1) { alvo.fagoY = 0; }
  if (i >= 2) { alvo.contracao = 1; alvo.injecao = 1; alvo.bactOpac = 0.5; v([4, 0.2, 8], [0, -2.2, 0]); }
  if (i >= 3) { alvo.copias = 1; alvo.bactOpac = 0.38; v([0.5, -0.8, 9], [0, -3, 0]); }
  if (i >= 4) { alvo.copias = 0; alvo.novos = 1; }
  if (i === 5) { alvo.lise = 1; v([0.5, -0.5, 12], [0, -3, 0]); }
  controles.autoRotate = i === 0;
  atual.cam.copy(camera.position);
  atual.olhar.copy(controles.target);
  passoAtual = i;
  atualizarTexto();
}

// fago começa no alto nos passos com bactéria e desce
let passoAtual = 0;
let tempoPasso = 0;

function animar(dt) {
  const k = 1 - Math.pow(0.02, dt); // suavização
  for (const c of ["contracao", "injecao", "bact", "bactOpac", "copias", "novos", "lise"]) atual[c] += (alvo[c] - atual[c]) * k;
  atual.cam.lerp(alvo.cam, k * 0.8);
  atual.olhar.lerp(alvo.olhar, k * 0.8);

  // descida na adsorção
  const desce = passoAtual >= 1 ? Math.min(1, tempoPasso / 1.6) : 1;
  const yInicial = passoAtual === 1 ? 3 * (1 - easeOut(desce)) : 0;
  const yFago = passoAtual >= 1 ? -0.05 + yInicial : 0;
  F.fago.position.y = yFago;

  // contração da bainha: anéis se aproximam e o corpo desce
  const c = atual.contracao;
  F.bainha.children.forEach((anel, i) => { anel.position.y = i * 0.13 * (1 - 0.45 * c); anel.scale.setScalar(1 + 0.25 * c); });
  F.corpo.position.y = -0.7 * c;
  F.tubo.position.y = -0.55 * c;
  if (F.dna) F.dna.visible = atual.injecao < 0.6;
  F.cabecaMat.opacity = 0.92 - 0.35 * atual.injecao;

  // DNA injetado
  dnaInjetado.visible = atual.injecao > 0.01 && passoAtual >= 2 && passoAtual <= 3;
  dnaInjetado.geometry.setDrawRange(0, Math.floor(dnaInjetadoGeo.index.count * Math.min(1, atual.injecao)));
  dnaInjetado.position.y = yFago;

  bacteria.visible = atual.bact > 0.02;
  bacteria.scale.setScalar(0.6 + 0.4 * atual.bact + 0.15 * atual.lise);
  bactMat.opacity = Math.min(atual.bact, atual.bactOpac) * (1 - atual.lise * 0.97);
  bactMat.depthWrite = bactMat.opacity > 0.95;

  copias.visible = atual.copias > 0.02;
  copias.children.forEach((m, i) => m.scale.setScalar(Math.max(0.001, atual.copias * (0.6 + 0.4 * Math.sin(performance.now() / 400 + i)))));

  novos.visible = atual.novos > 0.02;
  novos.children.forEach((f, i) => {
    f.scale.setScalar(0.22 * Math.max(0.001, atual.novos));
    f.position.copy(f.userData.base).addScaledVector(f.userData.dir, atual.lise * 5);
    f.rotation.y += dt * 0.6;
  });
  // a câmera viaja até o enquadramento do passo; depois o aluno pode girar à vontade
  if (tempoPasso < 1.8) {
    camera.position.copy(atual.cam);
    controles.target.copy(atual.olhar);
  }
}
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// ---------- Toque nas partes ----------
const info = document.getElementById("f3d-info");
const raio = new THREE.Raycaster();
const ponto = new THREE.Vector2();
let inicioToque = null;
let destacado = null;
renderer.domElement.addEventListener("pointerdown", (e) => { inicioToque = { x: e.clientX, y: e.clientY }; });
renderer.domElement.addEventListener("pointerup", (e) => {
  if (!inicioToque || Math.hypot(e.clientX - inicioToque.x, e.clientY - inicioToque.y) > 8) return;
  const r = renderer.domElement.getBoundingClientRect();
  ponto.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raio.setFromCamera(ponto, camera);
  const hit = raio.intersectObjects(clicaveis.filter((o) => o.visible && o.parent?.visible !== false), false)[0];
  mostrarParte(hit?.object.userData.parte);
});

function mostrarParte(id) {
  if (destacado) destacado.forEach((m) => m.material.emissive?.setHex(m.userData.emissiveOriginal ?? 0));
  destacado = null;
  if (!id) { info.hidden = true; return; }
  destacado = clicaveis.filter((m) => m.userData.parte === id);
  destacado.forEach((m) => {
    if (!m.material.userData.clonado) { m.material = m.material.clone(); m.material.userData.clonado = true; }
    m.userData.emissiveOriginal ??= m.material.emissive.getHex();
    m.material.emissive.setHex(0x1f6b55);
  });
  info.querySelector("strong").textContent = PARTES[id].nome;
  info.querySelector("span").textContent = PARTES[id].texto;
  info.hidden = false;
  controles.autoRotate = false;
}
info.querySelector("button").addEventListener("click", () => mostrarParte(null));

// botões de partes (acessível e fácil no celular)
document.getElementById("f3d-partes").innerHTML = ["capsideo", "dna", "bainha", "placa", "fibras"]
  .map((id) => `<button class="chip-parte" data-parte="${id}">${PARTES[id].nome.replace(/ \(.*\)/, "")}</button>`).join("");
document.getElementById("f3d-partes").addEventListener("click", (e) => {
  const b = e.target.closest(".chip-parte");
  if (!b) return;
  if (passoAtual !== 0) definirPasso(0);
  mostrarParte(b.dataset.parte);
});

// ---------- Passos ----------
const elTitulo = document.getElementById("f3d-passo-titulo");
const elTexto = document.getElementById("f3d-passo-texto");
const elPontos = document.getElementById("f3d-pontos");
const btAnt = document.getElementById("f3d-ant");
const btProx = document.getElementById("f3d-prox");
elPontos.innerHTML = PASSOS.map((_, i) => `<button aria-label="Passo ${i}" data-i="${i}"></button>`).join("");
function atualizarTexto() {
  elTitulo.textContent = PASSOS[passoAtual].titulo;
  elTexto.textContent = PASSOS[passoAtual].texto;
  elPontos.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", String(i === passoAtual)));
  btAnt.disabled = passoAtual === 0;
  btProx.textContent = passoAtual === 0 ? "Ver a infecção ›" : passoAtual === PASSOS.length - 1 ? "Recomeçar ↺" : "Próximo ›";
  document.getElementById("f3d-partes").hidden = passoAtual !== 0;
  mostrarParte(null);
  tempoPasso = 0;
}
btProx.addEventListener("click", () => definirPasso(passoAtual === PASSOS.length - 1 ? 0 : passoAtual + 1));
btAnt.addEventListener("click", () => definirPasso(Math.max(0, passoAtual - 1)));
elPontos.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) definirPasso(Number(b.dataset.i)); });

// ---------- Loop ----------
function redimensionar() {
  const w = palco.clientWidth, h = palco.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w / h < 1.3 ? 48 : 40;
  camera.updateProjectionMatrix();
}
new ResizeObserver(redimensionar).observe(palco);
redimensionar();

let antes = performance.now();
let visivel = true;
new IntersectionObserver(([e]) => (visivel = e.isIntersecting)).observe(palco);
renderer.setAnimationLoop((agora) => {
  const dt = Math.min(0.05, (agora - antes) / 1000);
  antes = agora;
  if (!visivel) return;
  tempoPasso += dt;
  animar(dt);
  controles.update();
  renderer.render(cena, camera);
});
definirPasso(0);
atual.cam.copy(alvo.cam);
camera.position.copy(alvo.cam);
document.getElementById("f3d-carregando")?.remove();
