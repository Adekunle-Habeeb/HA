"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { paintBase, paintFlora, normalFromPaint } from "@/lib/paint";
import { applyRealism, weaveNormal } from "@/lib/realism";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const c01 = (t: number) => Math.min(1, Math.max(0, t));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** The classic parametric heart as a THREE.Shape — every loving thing in this scene is drawn from it. */
function heartShape() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(a), 3);
    const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
    pts.push(new THREE.Vector2(x / 32, y / 32));
  }
  const s = new THREE.Shape();
  s.setFromPoints(pts);
  return s;
}

/** Flat heart (drifting motes + the open burst), or a softly puffed, bevelled one (the bow's charm). */
function heartGeometry(size: number, puff = 0) {
  const g = puff
    ? new THREE.ExtrudeGeometry(heartShape(), { depth: 0.5, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.09, bevelSegments: 2 })
    : new THREE.ShapeGeometry(heartShape());
  g.center();
  g.scale(size, size, size);
  return g;
}

/** A flat satin ribbon that gently twists along its length, so you see both faces like real ribbon. */
function ribbon(curve: THREE.CatmullRomCurve3, width: number, twist: number, seed: number, vcut = false) {
  const S = 160, Wd = 10, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const L = curve.getLength(), Z = new THREE.Vector3(0, 0, 1);
  const p = new THREE.Vector3(), tan = new THREE.Vector3(), side = new THREE.Vector3(), nrm = new THREE.Vector3();
  for (let i = 0; i <= S; i++) {
    const t = i / S;
    curve.getPointAt(t, p); curve.getTangentAt(t, tan);
    side.crossVectors(tan, Z).normalize(); nrm.crossVectors(tan, side).normalize();
    const a = twist * Math.sin(Math.PI * t) + 0.1 * Math.sin(t * L * 3 + seed), ca = Math.cos(a), sa = Math.sin(a);
    for (let j = 0; j <= Wd; j++) {
      const v = j / Wd - 0.5, e = Math.abs(2 * v);
      const q = p.clone().addScaledVector(side, v * width * ca).addScaledVector(nrm, v * width * sa);
      q.z += 0.035 * Math.sin(t * L * 4 + seed) * (1 - e * e) + 0.01 * Math.sin(t * L * 15 + v * 6 + seed) * (1 - e);
      if (vcut && t > 0.84) q.addScaledVector(tan, -((t - 0.84) / 0.16) * (1 - e) * 0.34); // swallow-tail notch
      pos.push(q.x, q.y, q.z); uv.push((t * L) / width, j / Wd);
    }
  }
  for (let i = 0; i < S; i++) for (let j = 0; j < Wd; j++) {
    const a = i * (Wd + 1) + j, b = a + 1, c = a + Wd + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function makeBow(mat: THREE.Material) {
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material = mat) => { const ms = new THREE.Mesh(g, m); ms.castShadow = true; ms.receiveShadow = true; return ms; };
  const P = (...a: number[][]) => new THREE.CatmullRomCurve3(a.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "centripetal");
  // Classic bow: one tall open loop and one low loop per side, so you can see through them.
  const up = P([-.12, .03, .12], [-.8, .75, .26], [-1.55, 1.25, .3], [-2.25, 1.05, .28], [-2.4, .5, .24], [-1.8, .08, .2], [-.95, -.02, .16], [-.12, -.02, .12]);
  const low = P([-.12, -.03, .15], [-.75, -.38, .24], [-1.45, -.78, .28], [-2.0, -.62, .26], [-1.95, -.2, .22], [-1.35, 0, .19], [-.65, .0, .16], [-.12, -.01, .14]);
  const tailA = P([-.1, -.2, .15], [-.5, -.9, .22], [-.9, -1.65, .13], [-1.1, -2.35, .2]);
  const tailB = P([.1, -.2, .17], [.5, -.85, .24], [.75, -1.5, .15], [1.15, -2.1, .22]);
  const G = new THREE.Group(), lL = new THREE.Group();
  lL.add(mesh(ribbon(up, .46, .9, 1)), mesh(ribbon(low, .4, -.7, 3)));
  const lR = lL.clone(); lR.scale.x = -1; lR.rotation.z = .03;
  const kg = new THREE.SphereGeometry(.2, 48, 32), kp = kg.attributes.position;
  for (let i = 0; i < kp.count; i++) { // soft gathered knot
    const x = kp.getX(i), y = kp.getY(i), z = kp.getZ(i), n = 1 + .04 * Math.sin(Math.atan2(z, x) * 7 + y * 5);
    kp.setXYZ(i, x * 1.1 * n, y * 1.15 * n, z * .7 * n);
  }
  kg.computeVertexNormals();
  const knot = mesh(kg); knot.position.z = .2;
  // A little rose-gold heart charm, hanging from the knot and swaying like a pendant.
  const charm = mesh(heartGeometry(.45, 1),
    new THREE.MeshPhysicalMaterial({ color: "#d9a08a", metalness: 0.8, roughness: 0.28, clearcoat: 0.5, clearcoatRoughness: 0.3 }));
  charm.position.set(0, -.44, .2);
  G.add(lL, lR, mesh(ribbon(tailA, .5, .5, 5, true)), mesh(ribbon(tailB, .5, -.5, 7, true)), knot, charm);
  return { G, lL, lR, charm };
}

export default function GateScene({ opening, onReady, onFail }: { opening: boolean; onReady: () => void; onFail: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const openAt = useRef<number | null>(null);
  const cb = useRef({ onReady, onFail });
  cb.current = { onReady, onFail };
  useEffect(() => { if (opening && openAt.current === null) openAt.current = performance.now() / 1000; }, [opening]);

  useEffect(() => {
    const canvas = ref.current!;
    let cleanup = () => {}, timer = 0;
    const start = () => {
      let renderer: THREE.WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
      catch { cb.current.onFail(); return () => {}; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(innerWidth, innerHeight, false);
      renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      const WH = 10, aspect = innerWidth / innerHeight, WW = WH * aspect;
      const cam = new THREE.PerspectiveCamera(30, aspect, 1, 100);
      cam.position.z = WH / 2 / Math.tan(THREE.MathUtils.degToRad(15));
      const scene = new THREE.Scene();
      const disposeEnv = applyRealism(renderer, scene);
      renderer.toneMappingExposure = 1.0;
      scene.add(new THREE.AmbientLight("#fff4ee", Math.PI * 0.5));
      const light = new THREE.DirectionalLight("#fff1e6", Math.PI * 0.55);
      light.castShadow = true; light.shadow.mapSize.set(2048, 2048); light.shadow.radius = 8;
      Object.assign(light.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 });
      light.shadow.bias = -0.0004; light.shadow.normalBias = 0.02;
      scene.add(light);

      const ch = 1400, cw = Math.min(1600, Math.max(320, Math.round((ch * innerWidth) / 2 / innerHeight)));
      const aniso = renderer.capabilities.getMaxAnisotropy(), texs: THREE.Texture[] = [];
      const door = (mirror: boolean) => {
        const c = document.createElement("canvas"), b = document.createElement("canvas");
        c.width = b.width = cw; c.height = b.height = ch;
        paintBase(c.getContext("2d")!, cw, ch, mirror);
        b.getContext("2d")!.drawImage(c, 0, 0);
        paintFlora(c.getContext("2d")!, cw, ch, mirror, mirror ? 23 : 11);
        const map = new THREE.CanvasTexture(c), nm = new THREE.CanvasTexture(normalFromPaint(c, b));
        map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = nm.anisotropy = aniso;
        texs.push(map, nm);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(WW / 2 + 0.03, WH),
          new THREE.MeshStandardMaterial({ map, normalMap: nm, normalScale: new THREE.Vector2(1.4, 1.4), roughness: 0.72, metalness: 0.02 }));
        m.receiveShadow = true;
        const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.035, WH),
          new THREE.MeshStandardMaterial({ color: "#c79f86", metalness: 0.75, roughness: 0.3 }));
        edge.position.set(mirror ? -WW / 4 : WW / 4, 0, 0.01); m.add(edge);
        return m;
      };
      const left = door(false), right = door(true);
      scene.add(left, right);

      const weave = weaveNormal(); texs.push(weave);
      const mat = new THREE.MeshPhysicalMaterial({
        color: "#b3cdb7", roughness: 0.4, metalness: 0, side: THREE.DoubleSide,
        sheen: 1, sheenColor: new THREE.Color("#eaf4eb"), sheenRoughness: 0.3, clearcoat: 0.15, clearcoatRoughness: 0.4,
        normalMap: weave, normalScale: new THREE.Vector2(0.15, 0.15),
      });
      const { G: bow, lL, lR, charm } = makeBow(mat);
      const bs = Math.min(1.3, (WW * 0.8) / 5);
      bow.position.z = 0.05; scene.add(bow);

      // ——— love in the air: drifting heart motes + a heart-burst the moment the doors part ———
      // Counts are capped by device so phones stay cool: fewer motes on small / low-DPR screens.
      const compact = innerWidth < 700 || renderer.getPixelRatio() <= 1;
      const DRIFT = compact ? 14 : 26;
      const BURST = compact ? 20 : 40;
      const heartG = heartGeometry(0.28);
      const heartM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
      const tint = [new THREE.Color("#f4a9bd"), new THREE.Color("#f7c8d2"), new THREE.Color("#ef93ab"), new THREE.Color("#eac4a6")];
      type Mote = { x: number; y: number; z: number; vy: number; s: number; ph: number; sw: number; rz: number };
      const drift = new THREE.InstancedMesh(heartG, heartM, DRIFT);
      drift.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      drift.frustumCulled = false;
      const motes: Mote[] = [];
      for (let i = 0; i < DRIFT; i++) {
        motes.push({ x: rand(-WW / 2, WW / 2), y: rand(-WH / 2, WH / 2), z: rand(0.2, 2.4), vy: rand(0.12, 0.3), s: rand(0.5, 1.3), ph: rand(0, 6.28), sw: rand(0.4, 1), rz: rand(-0.4, 0.4) });
        drift.setColorAt(i, tint[i % tint.length]);
      }
      if (drift.instanceColor) drift.instanceColor.needsUpdate = true;
      scene.add(drift);

      const burstM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false });
      const burst = new THREE.InstancedMesh(heartG, burstM, BURST);
      burst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      burst.frustumCulled = false;
      burst.visible = false;
      const sparks = Array.from({ length: BURST }, (): Mote & { vx: number; vz: number } => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0, ph: rand(0, 6.28), sw: 0, rz: 0 }));
      for (let i = 0; i < BURST; i++) burst.setColorAt(i, tint[(i + 1) % tint.length]);
      if (burst.instanceColor) burst.instanceColor.needsUpdate = true;
      scene.add(burst);
      let burstOn = false;
      const dummy = new THREE.Object3D();

      const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
      const move = (e: PointerEvent) => { ptr.tx = (e.clientX / innerWidth - 0.5) * 2; ptr.ty = (e.clientY / innerHeight - 0.5) * 2; };
      addEventListener("pointermove", move);

      const clock = new THREE.Clock();
      let raf = 0, told = false, faded = false, last = 0;
      const loop = () => {
        const t = clock.getElapsedTime();
        const dt = Math.min(0.05, t - last); last = t;
        ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
        light.position.set(-4 + ptr.x * 5 + Math.sin(t * 0.4) * 1.2, 5 - ptr.y * 3 + Math.cos(t * 0.35) * 0.6, 8);
        const el = openAt.current === null ? 0 : performance.now() / 1000 - openAt.current;
        const e1 = ease(c01(el / 1)), e2 = ease(c01((el - 0.55) / 2.1));
        if (el > 0 && !faded) { mat.transparent = true; mat.needsUpdate = true; faded = true; }
        bow.position.y = Math.sin(t * 1.3) * 0.05 + e1 * 0.8;
        bow.scale.setScalar(bs * (1 + e1 * 0.25));
        bow.rotation.set(-ptr.y * 0.1, ptr.x * 0.16, -e1 * 0.08);
        lL.rotation.z = e1 * 0.3 + Math.sin(t * 1.1) * 0.01; lR.rotation.z = 0.03 - e1 * 0.3 - Math.sin(t * 1.1) * 0.01;
        charm.rotation.z = Math.sin(t * 1.5) * 0.16 + e1 * 0.6; // the little heart swings on its knot
        mat.opacity = 1 - e1; bow.visible = e1 < 1;
        left.position.x = -WW / 4 - e2 * (WW / 2 + 0.3); right.position.x = WW / 4 + e2 * (WW / 2 + 0.3);

        // drifting hearts: they rise a little quicker (and merrier) as the gate opens
        const rise = 1 + e1 * 2.2;
        for (let i = 0; i < DRIFT; i++) {
          const p = motes[i];
          p.y += p.vy * rise * dt;
          if (p.y > WH / 2 + 0.6) { p.y = -WH / 2 - 0.6; p.x = rand(-WW / 2, WW / 2); }
          dummy.position.set(p.x + Math.sin(t * p.sw + p.ph) * 0.35, p.y, p.z);
          dummy.rotation.set(0, 0, p.rz + Math.sin(t * p.sw * 0.7 + p.ph) * 0.35);
          dummy.scale.setScalar(p.s);
          dummy.updateMatrix();
          drift.setMatrixAt(i, dummy.matrix);
        }
        drift.instanceMatrix.needsUpdate = true;

        // one warm burst of hearts, launched from the bow the instant the doors begin to part
        if (el > 0 && !burstOn) {
          burstOn = true; burst.visible = true;
          for (const p of sparks) {
            p.x = rand(-0.2, 0.2); p.y = 1 + rand(-0.2, 0.3); p.z = rand(0.6, 1.4);
            const a = rand(0, Math.PI * 2), sp = rand(1.2, 2.8);
            p.vx = Math.cos(a) * sp; p.vz = Math.sin(a) * sp * 0.5; p.vy = rand(1.2, 2.6);
            p.s = rand(0.3, 0.8);
          }
        }
        if (burstOn) {
          const k = 1 - c01(el / 2.4);
          for (let i = 0; i < BURST; i++) {
            const p = sparks[i];
            p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vy -= 0.7 * dt;
            dummy.position.set(p.x, p.y, p.z);
            dummy.rotation.set(0, 0, p.ph + el * 0.8);
            dummy.scale.setScalar(Math.max(0.0001, p.s * k));
            dummy.updateMatrix();
            burst.setMatrixAt(i, dummy.matrix);
          }
          burst.instanceMatrix.needsUpdate = true;
          burstM.opacity = 0.95 * k;
          if (k <= 0) { burst.visible = false; burstOn = false; }
        }

        renderer.render(scene, cam);
        if (!told) { told = true; cb.current.onReady(); }
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf); removeEventListener("pointermove", move);
        texs.forEach((x) => x.dispose()); disposeEnv();
        drift.dispose(); burst.dispose(); // frees instanceMatrix/instanceColor buffers
        scene.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          const mm = m.material as THREE.Material | THREE.Material[] | undefined;
          if (Array.isArray(mm)) mm.forEach((x) => x.dispose()); else mm?.dispose();
        });
        renderer.dispose();
      };
    };
    cleanup = start();
    const onResize = () => {
      if (openAt.current !== null) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => { cleanup(); cleanup = start(); }, 250);
    };
    addEventListener("resize", onResize);
    return () => { clearTimeout(timer); removeEventListener("resize", onResize); cleanup(); };
  }, []);

  return <canvas ref={ref} className="gate-canvas" />;
}
