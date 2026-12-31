// Peças de paisagem usadas nas fichas de ecologia: árvores, nuvens, sol, peixes, aves, bichos, capim e setas.
import * as THREE from "three";
import { esfera, cilindro, caixa, tubinho, tuboVar, ale } from "./formas.js";

export function arvore(mat, { alt = 1.6, copa = 0.7, cor = 0x3aa35a, tronco = 0x8a5a30 } = {}) {
  const g = new THREE.Group(), m = mat(cor);
  g.add(cilindro(0.06 * alt, 0.1 * alt, alt, mat(tronco), [0, alt / 2, 0], 12));
  [[0, alt * 1.08, 0, 1], [copa * 0.55, alt * 0.95, copa * 0.2, 0.72], [-copa * 0.55, alt * 0.98, -copa * 0.15, 0.75], [0.1, alt * 0.95, -copa * 0.55, 0.65], [0, alt * 0.93, copa * 0.55, 0.65]]
    .forEach(([x, y, z, e]) => g.add(esfera(copa * e, m, [x, y, z], [1, 0.85, 1], 16)));
  g.userData.copa = m;
  return g;
}
export function capim(mat, n = 7, cor = 0x4fae4a, alt = 0.35) {
  const g = new THREE.Group(), m = mat(cor);
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.05 + ale(i, 2) * 0.1, h = alt * (0.7 + ale(i, 3) * 0.6), x = Math.cos(a) * r, z = Math.sin(a) * r; g.add(tubinho([[x, 0, z], [x * 1.6, h * 0.6, z * 1.6], [x * 3, h, z * 3]], 0.016, m, false, 6)); }
  return g;
}
export function nuvem(mat, cor = 0xffffff, e = 1) {
  const g = new THREE.Group(), m = mat(cor, { roughness: 0.9 });
  [[0, 0, 0, 0.42], [0.42, -0.06, 0.05, 0.32], [-0.44, -0.07, 0, 0.32], [0.16, 0.16, -0.08, 0.32], [-0.2, 0.12, 0.1, 0.3]].forEach(([x, y, z, r]) => g.add(esfera(r * e, m, [x * e, y * e, z * e], [1, 0.8, 1], 16)));
  return g;
}
export function solBola(r = 0.5) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: 0xffc83c });
  g.add(esfera(r, m, [0, 0, 0], [1, 1, 1], 24), esfera(r * 1.35, new THREE.MeshBasicMaterial({ color: 0xffd97a, transparent: true, opacity: 0.28, depthWrite: false }), [0, 0, 0], [1, 1, 1], 24));
  return g;
}
// Peixe olhando para +x
export function peixe(mat, cor = 0xe07a00, e = 1) {
  const g = new THREE.Group(), m = mat(cor);
  g.add(esfera(0.2 * e, m, [0, 0, 0], [1.6, 0.85, 0.5], 18));
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.17 * e, 0.26 * e, 4), m); c.rotation.z = -Math.PI / 2; c.scale.z = 0.25; c.position.x = -0.4 * e;
  const d = new THREE.Mesh(new THREE.ConeGeometry(0.1 * e, 0.16 * e, 4), m); d.scale.z = 0.2; d.position.set(-0.02 * e, 0.2 * e, 0);
  g.add(c, d);
  [-1, 1].forEach((s) => g.add(esfera(0.028 * e, mat(0x141414), [0.2 * e, 0.04 * e, s * 0.072 * e], [1, 1, 1], 8)));
  g.userData.cauda = c;
  return g;
}
// Ave simples olhando para +x. `pernas` para garças.
export function ave(mat, cor = 0xffffff, bico = 0xffa928, { pernas = 0, pescoco = 0.12 } = {}) {
  const g = new THREE.Group(), m = mat(cor), y = pernas + 0.18;
  g.add(esfera(0.17, m, [0, y, 0], [1.5, 0.9, 0.8], 16), tubinho([[0.18, y + 0.05, 0], [0.27, y + pescoco * 0.6, 0], [0.25, y + 0.08 + pescoco, 0]], 0.045, m, false, 10), esfera(0.085, m, [0.27, y + 0.1 + pescoco, 0], [1, 1, 1], 12));
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.18, 8), mat(bico)); b.rotation.z = -Math.PI / 2; b.position.set(0.43, y + 0.09 + pescoco, 0); g.add(b);
  [-1, 1].forEach((s) => { g.add(esfera(0.016, mat(0x141414), [0.31, y + 0.12 + pescoco, s * 0.06], [1, 1, 1], 8), esfera(0.12, m, [-0.05, y + 0.03, s * 0.12], [1.6, 0.6, 0.3], 12)); if (pernas) g.add(cilindro(0.012, 0.012, pernas + 0.08, mat(0x55555f), [0, pernas / 2, s * 0.05], 6)); });
  return g;
}
// Mamífero de quatro patas, olhando para +x
export function bicho(mat, cor = 0xa8703a, { e = 1, orelha = "redonda", rabo = 0.35, manchas = 0, focinho = 0.09 } = {}) {
  const g = new THREE.Group(), m = mat(cor);
  g.add(esfera(0.26, m, [0, 0.42, 0], [1.65, 0.9, 0.85], 20), esfera(0.17, m, [0.48, 0.6, 0], [1.05, 1, 0.95], 16), esfera(focinho, m, [0.63, 0.55, 0], [1.2, 0.8, 0.9], 12), esfera(0.025, mat(0x141414), [0.73, 0.57, 0], [1, 1, 1], 8));
  [-1, 1].forEach((s) => {
    [0.27, -0.27].forEach((x) => g.add(cilindro(0.065, 0.055, 0.34, m, [x, 0.17, s * 0.13], 10)));
    g.add(esfera(0.022, mat(0x141414), [0.6, 0.66, s * 0.085], [1, 1, 1], 8));
    if (orelha === "pontuda") { const o = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.15, 8), m); o.position.set(0.44, 0.79, s * 0.09); g.add(o); } else g.add(esfera(0.055, m, [0.42, 0.75, s * 0.11], [0.7, 1, 0.6], 10));
  });
  if (rabo) g.add(tubinho([[-0.4, 0.46, 0], [-0.55, 0.5, 0], [-0.55 - rabo * 0.5, 0.42 + rabo * 0.7, 0]], 0.03, m, false, 10));
  for (let i = 0; i < manchas; i++) { const a = ale(i, 2) * 1.6 - 0.8, x = -0.32 + ale(i, 3) * 0.62, s = i % 2 ? 1 : -1; const r = Math.sqrt(Math.max(0, 1 - (x / 0.43) ** 2)); g.add(esfera(0.035, mat(0x5a3a14), [x, 0.42 + Math.sin(a) * 0.23 * r, s * Math.cos(a) * 0.215 * r], [1, 1, 0.5], 8)); }
  g.scale.setScalar(e);
  return g;
}
export function seta(a, b, material, raio = 0.04) {
  const g = new THREE.Group(), va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const c = new THREE.Mesh(new THREE.CylinderGeometry(raio, raio, L * 0.8, 12), material); c.position.copy(va).addScaledVector(d, 0.4);
  const p = new THREE.Mesh(new THREE.ConeGeometry(raio * 2.8, L * 0.2, 14), material); p.position.copy(va).addScaledVector(d, 0.9);
  c.quaternion.copy(q); p.quaternion.copy(q); g.add(c, p);
  return g;
}
export function cogumelo(mat, cor = 0xc2562e, e = 1) {
  const g = new THREE.Group(), ch = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(cor, { side: THREE.DoubleSide }));
  ch.position.y = 0.17; g.add(cilindro(0.035, 0.045, 0.2, mat(0xf2e6d0), [0, 0.1, 0], 10), ch); g.scale.setScalar(e);
  return g;
}
export function casa(mat, parede = 0xffd9a8, telha = 0xc2562e) {
  const g = new THREE.Group(), t = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.6, 4), mat(telha));
  t.rotation.y = Math.PI / 4; t.position.y = 1.35; t.scale.z = 0.85;
  g.add(caixa(1.5, 1.05, 1.2, mat(parede), [0, 0.52, 0]), caixa(0.32, 0.62, 0.04, mat(0x8a5a30), [0.3, 0.31, 0.61]), caixa(0.3, 0.3, 0.04, mat(0x7fc8ff), [-0.35, 0.62, 0.61]), t);
  return g;
}
export { tuboVar };
