// Motor comum das fichas 3D: cena, câmera que viaja entre passos, toque nas partes,
// botões de partes, navegação por passos e loop. Cada ficha monta seus objetos em `construir`.
//
// iniciarFicha({
//   partes: { id: { nome, texto } },   chips: ["id", ...],   passos: [{ titulo, texto, cam:[x,y,z], olhar:[x,y,z] }],
//   rotuloComecar: "Começar ›",  envolventes: ["externa", "interna"], soBotao: ["id"] (partes que só abrem pelo botão),
//   construir({ THREE, cena, mat, marcar }) => ({ animar(dt, passo, tempoPasso, k) })
// })
import * as THREE from "three";
import { OrbitControls } from "three/addons/OrbitControls.js";

export const CORES = { roxo: 0x3815e8, roxoEsc: 0x2509b0, menta: 0x3effb6, verde: 0x1c8d70, laranja: 0xe07a00, preto: 0x141414 };
export const suave = (t) => t * t * (3 - 2 * t);
export const limitar = (t) => Math.max(0, Math.min(1, t));

export function iniciarFicha(cfg) {
  const palco = document.getElementById("f3d-palco");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  palco.prepend(renderer.domElement);

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
  const controles = new OrbitControls(camera, renderer.domElement);
  controles.enableDamping = true;
  controles.enablePan = false;
  controles.minDistance = cfg.distMin ?? 3;
  controles.maxDistance = cfg.distMax ?? 30;
  controles.autoRotateSpeed = 1.1;

  cena.add(new THREE.HemisphereLight(0xffffff, 0xd8d4ff, 1.6));
  const sol = new THREE.DirectionalLight(0xffffff, 2.2);
  sol.position.set(4, 8, 5);
  cena.add(sol);
  const contra = new THREE.DirectionalLight(0x3efffb, 0.7);
  contra.position.set(-5, 2, -4);
  cena.add(contra);

  const mat = (cor, extra = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.45, metalness: 0.05, ...extra });
  const clicaveis = [];
  const marcar = (obj, parte) => {
    obj.traverse((o) => { if (o.isMesh) { o.userData.parte = parte; clicaveis.push(o); } });
    return obj;
  };
  const ficha = cfg.construir({ THREE, cena, mat, marcar, camera });

  // ---------- passos e câmera ----------
  const alvo = { cam: new THREE.Vector3(), olhar: new THREE.Vector3() };
  const atual = { cam: new THREE.Vector3(), olhar: new THREE.Vector3() };
  let passoAtual = 0, tempoPasso = 0;

  function definirPasso(i) {
    const p = cfg.passos[i];
    // no celular em pé a câmera fica mais longe para tudo caber
    const afast = camera.aspect < 0.8 ? 1.4 : camera.aspect < 1.3 ? 1.35 : 1;
    alvo.olhar.set(...p.olhar);
    alvo.cam.set(...p.cam).sub(alvo.olhar).multiplyScalar(afast).add(alvo.olhar);
    atual.cam.copy(camera.position);
    atual.olhar.copy(controles.target);
    controles.autoRotate = i === 0 && cfg.girarNoInicio !== false;
    passoAtual = i;
    tempoPasso = 0;
    atualizarTexto();
  }

  // ---------- toque nas partes ----------
  const info = document.getElementById("f3d-info");
  const raio = new THREE.Raycaster();
  const ponto = new THREE.Vector2();
  let inicioToque = null, destacado = null;
  const visivelDeVerdade = (o) => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
  renderer.domElement.addEventListener("pointerdown", (e) => { inicioToque = { x: e.clientX, y: e.clientY }; });
  renderer.domElement.addEventListener("pointerup", (e) => {
    if (!inicioToque || Math.hypot(e.clientX - inicioToque.x, e.clientY - inicioToque.y) > 8) return;
    const r = renderer.domElement.getBoundingClientRect();
    ponto.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raio.setFromCamera(ponto, camera);
    const soBotao = cfg.soBotao ?? [];
    const hits = raio.intersectObjects(clicaveis.filter((o) => visivelDeVerdade(o) && !soBotao.includes(o.userData.parte)), false);
    // partes que envolvem outras (membrana, vidro) só valem se não houver nada dentro na linha do toque;
    // entre elas, vale a mais interna (a última da lista)
    const env = cfg.envolventes ?? [];
    const nivel = (h) => env.indexOf(h.object.userData.parte);
    const hit = hits.find((h) => nivel(h) < 0) ?? hits.reduce((a, h) => (!a || nivel(h) > nivel(a) ? h : a), null);
    mostrarParte(hit?.object.userData.parte);
  });
  function mostrarParte(id) {
    if (destacado) destacado.forEach((m) => m.material.emissive?.setHex(m.userData.emissiveOriginal ?? 0));
    destacado = null;
    if (!id || !cfg.partes[id]) { info.hidden = true; return; }
    destacado = clicaveis.filter((m) => m.userData.parte === id);
    destacado.forEach((m) => {
      if (!m.material.emissive) return;
      if (!m.material.userData.clonado) { m.material = m.material.clone(); m.material.userData.clonado = true; }
      m.userData.emissiveOriginal ??= m.material.emissive.getHex();
      m.material.emissive.setHex(0x1f6b55);
    });
    info.querySelector("strong").textContent = cfg.partes[id].nome;
    info.querySelector("span").textContent = cfg.partes[id].texto;
    info.hidden = false;
    controles.autoRotate = false;
  }
  info.querySelector("button").addEventListener("click", () => mostrarParte(null));

  const elPartes = document.getElementById("f3d-partes");
  elPartes.innerHTML = cfg.chips.map((id) => `<button class="chip-parte" data-parte="${id}">${cfg.partes[id].curto ?? cfg.partes[id].nome}</button>`).join("");
  elPartes.addEventListener("click", (e) => {
    const b = e.target.closest(".chip-parte");
    if (!b) return;
    if (passoAtual !== 0) definirPasso(0);
    mostrarParte(b.dataset.parte);
  });

  // ---------- textos e botões ----------
  const elTitulo = document.getElementById("f3d-passo-titulo");
  const elTexto = document.getElementById("f3d-passo-texto");
  const elPontos = document.getElementById("f3d-pontos");
  const btAnt = document.getElementById("f3d-ant");
  const btProx = document.getElementById("f3d-prox");
  elPontos.innerHTML = cfg.passos.map((_, i) => `<button aria-label="Passo ${i + 1}" data-i="${i}"></button>`).join("");
  function atualizarTexto() {
    elTitulo.textContent = cfg.passos[passoAtual].titulo;
    elTexto.textContent = cfg.passos[passoAtual].texto;
    elPontos.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", String(i === passoAtual)));
    btAnt.disabled = passoAtual === 0;
    const ultimo = passoAtual === cfg.passos.length - 1;
    btProx.textContent = passoAtual === 0 ? (cfg.rotuloComecar ?? "Começar ›") : ultimo ? "Recomeçar ↺" : "Próximo ›";
    elPartes.hidden = passoAtual !== 0;
    mostrarParte(null);
  }
  btProx.addEventListener("click", () => definirPasso(passoAtual === cfg.passos.length - 1 ? 0 : passoAtual + 1));
  btAnt.addEventListener("click", () => definirPasso(Math.max(0, passoAtual - 1)));
  elPontos.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) definirPasso(Number(b.dataset.i)); });

  // ---------- loop ----------
  function redimensionar() {
    const w = palco.clientWidth, h = palco.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1.3 ? 48 : 40;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(redimensionar).observe(palco);
  redimensionar();

  let antes = performance.now(), visivel = true;
  new IntersectionObserver(([e]) => (visivel = e.isIntersecting)).observe(palco);
  renderer.setAnimationLoop((agora) => {
    const dt = Math.min(0.05, (agora - antes) / 1000);
    antes = agora;
    if (!visivel) return;
    tempoPasso += dt;
    const k = 1 - Math.pow(0.02, dt);
    ficha.animar(dt, passoAtual, tempoPasso, k);
    // a câmera viaja até o enquadramento do passo; depois o aluno gira à vontade
    if (tempoPasso < 1.8) {
      atual.cam.lerp(alvo.cam, k * 0.8);
      atual.olhar.lerp(alvo.olhar, k * 0.8);
      camera.position.copy(atual.cam);
      controles.target.copy(atual.olhar);
    }
    controles.update();
    renderer.render(cena, camera);
  });
  definirPasso(0);
  atual.cam.copy(alvo.cam);
  atual.olhar.copy(alvo.olhar);
  camera.position.copy(alvo.cam);
  controles.target.copy(alvo.olhar);
  document.getElementById("f3d-carregando")?.remove();
}
