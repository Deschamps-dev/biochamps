// Formas e movimentos usados em várias fichas: tubo de raio variável, esferas, fila de partículas em uma curva.
import * as THREE from "three";
import { rotulo } from "./rotulos.js";

// A posição é limitada a 0–1: no primeiro quadro o tempo pode vir um pouco negativo.
export function curva(pontos, fechada = false) {
  const c = new THREE.CatmullRomCurve3(pontos.map((p) => new THREE.Vector3(...p)), fechada, "catmullrom", 0.5), original = c.getPointAt.bind(c);
  c.getPointAt = (u, alvo) => original(Math.max(0, Math.min(1, u)), alvo);
  return c;
}
export const ale = (i, k = 1) => { const x = Math.sin(i * 91.7 * k + 1.3) * 43758.5; return x - Math.floor(x); };

export function esfera(r, material, p = [0, 0, 0], e = [1, 1, 1], seg = 28) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), material);
  m.position.set(...p); m.scale.set(...e);
  return m;
}
export function caixa(l, a, p, material, pos = [0, 0, 0]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), material);
  m.position.set(...pos);
  return m;
}
export function cilindro(r1, r2, h, material, pos = [0, 0, 0], seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), material);
  m.position.set(...pos);
  return m;
}
export function grupo(pai, ...filhos) { const g = new THREE.Group(); if (filhos.length) g.add(...filhos); pai.add(g); return g; }
export function nome(pai, texto, pos, cor = "#141414", altura = 0.4) { const r = rotulo(texto, { cor, altura, depthTest: false }); r.position.set(...pos); pai.add(r); return r; }
export const tubinho = (pontos, raio, material, fechada = false, seg = 90) => new THREE.Mesh(new THREE.TubeGeometry(curva(pontos, fechada), seg, raio, 14, fechada), material);

// Tubo cujo raio é uma função de u (0 a 1). `malha.redesenhar(raio)` atualiza a forma na hora.
export function tuboVar(pontos, raio, material, seg = 80, lados = 20) {
  const c = curva(pontos), fr = c.computeFrenetFrames(seg, false), ps = c.getSpacedPoints(seg);
  const pos = new Float32Array((seg + 1) * (lados + 1) * 3), idx = [];
  for (let i = 0; i < seg; i++) for (let j = 0; j < lados; j++) { const a = i * (lados + 1) + j, b = a + lados + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, material);
  m.redesenhar = (f) => {
    let k = 0;
    for (let i = 0; i <= seg; i++) for (let j = 0; j <= lados; j++) {
      const a = (j / lados) * Math.PI * 2, r = f(i / seg, a), n = fr.normals[i], b = fr.binormals[i], p = ps[i];
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      pos[k++] = p.x + n.x * x + b.x * y; pos[k++] = p.y + n.y * x + b.y * y; pos[k++] = p.z + n.z * x + b.z * y;
    }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  };
  m.redesenhar(raio); m.curva = c;
  return m;
}

// Fila de partículas que percorre uma curva sem parar. `fila.andar(t)` posiciona todas.
export function fila(pai, n, c, criar, { vel = 0.1, espalhar = 0, de = 0, ate = 1 } = {}) {
  const ms = Array.from({ length: n }, (_, i) => { const m = criar(i); pai.add(m); return m; });
  const v = new THREE.Vector3();
  return { ms, andar(t, visivel = true, v2 = vel) { ms.forEach((m, i) => {
    m.visible = visivel; if (!visivel) return;
    c.getPointAt(de + (ate - de) * ((i / n + t * v2) % 1), v);
    m.position.set(v.x + (ale(i, 3) - 0.5) * espalhar, v.y + (ale(i, 5) - 0.5) * espalhar, v.z + (ale(i, 7) - 0.5) * espalhar);
  }); } };
}

// Pessoa simples, de corpo inteiro (altura aproximada 2).
export function pessoa(mat, corRoupa, corPele = 0xc98d63) {
  const g = new THREE.Group(), pele = mat(corPele), roupa = mat(corRoupa);
  g.add(esfera(0.24, pele, [0, 1.75, 0]), cilindro(0.2, 0.32, 0.8, roupa, [0, 1.12, 0]), esfera(0.2, roupa, [0, 1.5, 0], [1.1, 0.6, 0.9]));
  [-1, 1].forEach((s) => { const b = cilindro(0.07, 0.06, 0.75, pele, [s * 0.33, 1.13, 0], 12); b.rotation.z = s * 0.18; const p = cilindro(0.1, 0.08, 0.75, roupa, [s * 0.14, 0.38, 0], 12); g.add(b, p); });
  g.userData.roupa = roupa;
  return g;
}

// Placa com texto que muda (contadores). Guarda cada texto já desenhado.
export function painel(pai, pos, cor = "#141414", altura = 0.45) {
  const feitos = new Map(); let atual = null, ligado = true;
  return {
    texto(s) { if (atual) atual.visible = false; if (!feitos.has(s)) feitos.set(s, nome(pai, s, pos, cor, altura)); atual = feitos.get(s); atual.visible = ligado; },
    ver(v) { ligado = v; if (atual) atual.visible = v; },
  };
}
