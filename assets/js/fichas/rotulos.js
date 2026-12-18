// Rótulos de texto para as fichas 3D (canvas → textura) e tubos entre dois pontos.
import * as THREE from "three";

function canvasTexto(texto, { cor = "#3815E8", letra = "#fff", tam = 56, pad = 34 } = {}) {
  const c = document.createElement("canvas");
  const g = c.getContext("2d");
  const fonte = `800 ${tam}px Archivo, Arial, sans-serif`;
  g.font = fonte;
  const linhas = String(texto).split("\n");
  const w = Math.ceil(Math.max(...linhas.map((l) => g.measureText(l).width))) + pad * 2;
  const h = Math.round(tam * 1.25 * linhas.length + pad);
  c.width = w; c.height = h;
  g.font = fonte;
  if (cor) { g.fillStyle = cor; g.beginPath(); g.roundRect(2, 2, w - 4, h - 4, Math.min(40, h / 2)); g.fill(); }
  g.fillStyle = letra; g.textAlign = "center"; g.textBaseline = "middle";
  linhas.forEach((l, i) => g.fillText(l, w / 2, pad / 2 + tam * 1.25 * (i + 0.5) + 2));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return { t, aspecto: w / h };
}

// Placa que sempre olha para a câmera. `altura` em unidades da cena.
export function rotulo(texto, opcoes = {}) {
  const { t, aspecto } = canvasTexto(texto, opcoes);
  const altura = opcoes.altura ?? 0.42;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: opcoes.depthTest ?? true }));
  s.scale.set(altura * aspecto, altura, 1);
  s.renderOrder = 5;
  return s;
}

// Placa plana (não gira com a câmera).
export function placa(texto, opcoes = {}) {
  const { t, aspecto } = canvasTexto(texto, opcoes);
  const altura = opcoes.altura ?? 0.42;
  return new THREE.Mesh(new THREE.PlaneGeometry(altura * aspecto, altura), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide }));
}

// Cilindro ligando os pontos a e b.
export function tubo(a, b, raio, material) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(raio, raio, d.length(), 14), material);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}

// Esfera na junção (deixa as curvas do tubo arredondadas).
export function junta(p, raio, material) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(raio, 14, 10), material);
  m.position.set(...p);
  return m;
}
