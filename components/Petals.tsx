"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const COLORS = ["#f4c6cd", "#f9dfe2", "#fff6f3", "#eaa9b4", "#cfe0d0"];

function petalGeo() {
  const g = new THREE.PlaneGeometry(1, 1, 6, 10), p = g.attributes.position, col: number[] = [];
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5, x = p.getX(i);
    const nx = x * Math.pow(Math.sin(Math.PI * (0.04 + t * 0.92)), 0.55) * (0.55 + 0.45 * t) * 0.62;
    p.setXYZ(i, nx, (t - 0.5) * 0.95, 1.2 * nx * nx + 0.05 * Math.sin(t * Math.PI));
    const k = 0.72 + 0.28 * t; col.push(k, k * 0.97, k * 0.97);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}

export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!, renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.1, 100); cam.position.z = 14;
    scene.add(new THREE.AmbientLight("#fff0ee", 1.3));
    const sun = new THREE.DirectionalLight("#fff6ee", 1.8); sun.position.set(3, 5, 6); scene.add(sun);
    let W = 8;
    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); W = Math.tan(Math.PI / 7.2) * 14 * cam.aspect + 2; };
    resize(); addEventListener("resize", resize);
    const geo = petalGeo(), mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, transparent: true, opacity: 0.92 });
    const N = innerWidth < 700 ? 26 : 48, mesh = new THREE.InstancedMesh(geo, mat, N); scene.add(mesh);
    const ps = Array.from({ length: N }, (_, i) => {
      mesh.setColorAt(i, new THREE.Color(COLORS[i % COLORS.length]));
      return { x: (Math.random() - 0.5) * 2 * W, y: Math.random() * 16 - 8, z: Math.random() * 8 - 4, s: 0.5 + Math.random() * 0.6, v: 0.25 + Math.random() * 0.35, ph: Math.random() * 6.28, sp: 0.4 + Math.random() * 0.9 };
    });
    const o = new THREE.Object3D(), clock = new THREE.Clock(); let raf = 0, last = 0;
    const tick = () => {
      const t = clock.getElapsedTime(), dt = t - last; last = t;
      const gust = Math.sin(t * 0.25) * 0.5 + Math.sin(t * 0.7) * 0.2;
      ps.forEach((p, i) => {
        p.y -= p.v * dt; p.x += gust * dt * 0.6;
        if (p.y < -8) { p.y = 8; p.x = (Math.random() - 0.5) * 2 * W; }
        o.position.set(p.x + Math.sin(t * 0.6 + p.ph) * 1.1, p.y, p.z);
        o.rotation.set(Math.sin(t * p.sp + p.ph) * 1.2 + 0.6, t * 0.5 * p.sp + p.ph, Math.sin(t * 0.4 + p.ph) * 0.8);
        o.scale.setScalar(p.s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true; renderer.render(scene, cam); raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); geo.dispose(); mat.dispose(); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="petals" aria-hidden />;
}