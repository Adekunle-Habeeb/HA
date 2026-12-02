import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Filmic tone-mapping + soft studio reflections so satin actually looks like satin. */
export function applyRealism(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture; scene.environmentIntensity = 0.55; pm.dispose();
  return () => env.dispose();
}

/** Fine ribbon-weave normal map. */
export function weaveNormal() {
  const N = 64, c = document.createElement("canvas"); c.width = c.height = N;
  const ctx = c.getContext("2d")!, img = ctx.createImageData(N, N), k = (Math.PI * 2 * 4) / N;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = Math.cos(k * x) * Math.sin(k * y) * 0.5, dy = Math.sin(k * x) * Math.cos(k * y) * 0.5, n = 1 / Math.hypot(dx, dy, 1), p = (y * N + x) * 4;
    img.data.set([(-dx * n * 0.5 + 0.5) * 255, (dy * n * 0.5 + 0.5) * 255, (n * 0.5 + 0.5) * 255, 255], p);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 12); return t;
}