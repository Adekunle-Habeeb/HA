type Ctx = CanvasRenderingContext2D;
type Tone = [string, string, string]; // edge, mid, deep
const rng = (s: number) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const TAU = Math.PI * 2;
const TONES: Tone[] = [
  ["#fdeaec", "#f4c2ca", "#e29aa8"],
  ["#fffaf6", "#f8e6e1", "#e9cdc7"],
  ["#fbd6db", "#efa9b5", "#d4808f"],
];

/** Satin-and-linen door panel with a moulded frame and seam shadow. */
export function paintBase(ctx: Ctx, w: number, h: number, mirror: boolean) {
  const r = rng(mirror ? 7 : 3);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#fdf3ee"); g.addColorStop(0.5, "#f8e6df"); g.addColorStop(1, "#f1d6cf");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const s = ctx.createLinearGradient(0, 0, w, 0);
  s.addColorStop(0, "rgba(255,255,255,0)"); s.addColorStop(0.35, "rgba(255,255,255,.3)"); s.addColorStop(0.75, "rgba(255,255,255,0)");
  ctx.fillStyle = s; ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { ctx.fillStyle = `rgba(185,139,118,${0.025 + r() * 0.04})`; ctx.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { ctx.fillStyle = `rgba(255,255,255,${0.04 + r() * 0.06})`; ctx.fillRect(x, 0, 1, h); }
  const m = w * 0.1; ctx.lineWidth = 2;
  const panel = (o: number, c: string) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.roundRect(m + o, h * 0.035 + o, w - m * 2, h * 0.93, w * 0.06); ctx.stroke(); };
  panel(2, "rgba(255,255,255,.75)"); panel(0, "rgba(185,139,118,.6)");
  const sg = ctx.createLinearGradient(mirror ? 0 : w, 0, mirror ? w * 0.14 : w * 0.86, 0);
  sg.addColorStop(0, "rgba(110,65,55,.24)"); sg.addColorStop(1, "rgba(110,65,55,0)");
  ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
}

function petal(ctx: Ctx, R: number, t: Tone, r: () => number) {
  const w = R * (0.6 + r() * 0.14);
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-w, -R * 0.15, -w * 1.08, -R * 0.85, -w * 0.35, -R * 1.02);
  ctx.quadraticCurveTo(0, -R * 1.12, w * 0.35, -R * 1.02);
  ctx.bezierCurveTo(w * 1.08, -R * 0.85, w, -R * 0.15, 0, 0);
  const g = ctx.createRadialGradient(0, -R * 0.1, 0, 0, -R * 0.55, R * 0.95);
  g.addColorStop(0, t[2]); g.addColorStop(0.5, t[1]); g.addColorStop(1, t[0]);
  ctx.save(); ctx.shadowColor = "rgba(120,55,70,.32)"; ctx.shadowBlur = R * 0.1; ctx.shadowOffsetY = R * 0.03;
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.strokeStyle = "rgba(170,90,105,.12)"; ctx.lineWidth = Math.max(0.6, R * 0.008);
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(0, -R * 0.1); ctx.quadraticCurveTo(k * w * 0.2, -R * 0.55, k * w * 0.32, -R * 0.95); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = R * 0.022;
  ctx.beginPath(); ctx.moveTo(-w * 0.55, -R * 0.95); ctx.quadraticCurveTo(0, -R * 1.14, w * 0.55, -R * 0.95); ctx.stroke();
}

function rose(ctx: Ctx, x: number, y: number, R: number, t: Tone, r: () => number) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r() * TAU);
  const sh = ctx.createRadialGradient(0, R * 0.08, R * 0.2, 0, R * 0.08, R * 1.15);
  sh.addColorStop(0, "rgba(100,50,60,.28)"); sh.addColorStop(1, "rgba(100,50,60,0)");
  ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(0, R * 0.08, R * 1.15, 0, TAU); ctx.fill();
  const L: [number, number, number][] = [[8, 1, 0], [7, 0.82, 0.4], [6, 0.64, 0.9], [5, 0.48, 1.3], [4, 0.34, 0.2], [3, 0.22, 0.8]];
  L.forEach(([n, s, o]) => { for (let i = 0; i < n; i++) { ctx.save(); ctx.rotate(o + (i * TAU) / n + (r() - 0.5) * 0.3); ctx.translate(0, -R * s * 0.1); petal(ctx, R * s, t, r); ctx.restore(); } });
  ctx.strokeStyle = "rgba(160,80,95,.5)"; ctx.lineWidth = Math.max(0.8, R * 0.014); ctx.beginPath();
  for (let a = 0; a < 3.6 * Math.PI; a += 0.2) { const rr = R * 0.02 + a * R * 0.012; ctx[a ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.stroke(); ctx.restore();
}

function leaf(ctx: Ctx, x: number, y: number, len: number, ang: number, deep: boolean) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const wd = len * 0.38;
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.2, -wd, len * 0.75, -wd * 0.9, len, 0); ctx.bezierCurveTo(len * 0.75, wd * 0.9, len * 0.2, wd, 0, 0);
  const g = ctx.createLinearGradient(0, -wd, 0, wd);
  g.addColorStop(0, deep ? "#86a98d" : "#b3cfb6"); g.addColorStop(0.5, deep ? "#a4c3a9" : "#d0e2d1"); g.addColorStop(1, deep ? "#789a80" : "#9dbca2");
  ctx.save(); ctx.shadowColor = "rgba(50,80,60,.3)"; ctx.shadowBlur = len * 0.08; ctx.shadowOffsetY = len * 0.03;
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.strokeStyle = "rgba(80,115,92,.5)"; ctx.lineWidth = Math.max(0.6, len * 0.012); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.95, 0);
  for (let k = 1; k < 6; k++) for (const sgn of [-1, 1]) { ctx.moveTo((len * k) / 6.5, 0); ctx.lineTo((len * k) / 6.5 + len * 0.1, sgn * wd * 0.62); }
  ctx.strokeStyle = "rgba(80,115,92,.28)"; ctx.stroke(); ctx.restore();
}

function sprig(ctx: Ctx, x: number, y: number, len: number, ang: number, r: () => number) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = "#8aa68f"; ctx.lineWidth = Math.max(0.7, len * 0.015);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, (r() - 0.5) * len * 0.3, len, 0); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const bx = len * (0.25 + i * 0.11), by = (r() - 0.5) * len * 0.34, fr = len * (0.035 + r() * 0.02);
    ctx.fillStyle = r() > 0.5 ? "#fffaf8" : "#f6d3d8"; ctx.strokeStyle = "rgba(185,139,118,.4)"; ctx.lineWidth = 0.6;
    for (let p = 0; p < 5; p++) { ctx.beginPath(); ctx.arc(bx + Math.cos((p * TAU) / 5) * fr, by + Math.sin((p * TAU) / 5) * fr, fr * 0.8, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = "#d9b66a"; ctx.beginPath(); ctx.arc(bx, by, fr * 0.4, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/** Transparent-background floral garland hugging the outer edge. */
export function paintFlora(ctx: Ctx, w: number, h: number, mirror: boolean, seed: number) {
  const r = rng(seed * 977 + 13), u = Math.min(w, h * 0.55);
  ctx.save();
  if (mirror) { ctx.translate(w, 0); ctx.scale(-1, 1); }
  const X = (t: number) => u * (0.1 + 0.2 * Math.sin(t * Math.PI * 1.25 + 0.4)), Y = (t: number) => h * t;
  ctx.strokeStyle = "#7d9a80"; ctx.lineWidth = u * 0.012; ctx.lineCap = "round"; ctx.beginPath();
  for (let i = 0; i <= 80; i++) ctx[i ? "lineTo" : "moveTo"](X(i / 80), Y(i / 80));
  ctx.stroke();
  for (let i = 0; i < 36; i++) { const t = i / 35, s = i % 2 ? 1 : -1; leaf(ctx, X(t), Y(t), u * (0.07 + r() * 0.06), s * (0.5 + r() * 0.9), i % 3 === 0); }
  for (let i = 0; i < 18; i++) { const t = (i + r()) / 18; sprig(ctx, X(t), Y(t), u * (0.12 + r() * 0.1), -0.6 + r() * 1.2, r); }
  const R: [number, number, number, number][] = [
    [0.22, 0.02, 0.1, 1], [0.12, 0.17, 0.08, 2], [0.2, 0.33, 0.1, 0], [0.1, 0.5, 0.075, 1],
    [0.18, 0.66, 0.095, 2], [0.12, 0.8, 0.08, 0], [0.27, 0.97, 0.115, 1], [0.08, 0.91, 0.06, 2],
  ];
  R.slice().sort((a, b) => a[2] - b[2]).forEach(([dx, t, s, k]) => rose(ctx, X(t) + u * dx * 0.5, Y(t), u * s * 1.7, TONES[k], r));
  ctx.restore();
}

/** Normal map: raised appliqué florals over a fine woven fabric. */
export function normalFromPaint(c: HTMLCanvasElement, b: HTMLCanvasElement) {
  const w = c.width, h = c.height;
  const a = c.getContext("2d")!.getImageData(0, 0, w, h).data, bb = b.getContext("2d")!.getImageData(0, 0, w, h).data;
  const H = new Float32Array(w * h);
  for (let i = 0, p = 0; i < H.length; i++, p += 4) {
    const d = Math.min((Math.abs(a[p] - bb[p]) + Math.abs(a[p + 1] - bb[p + 1]) + Math.abs(a[p + 2] - bb[p + 2])) / 60, 1);
    const lum = (a[p] * 0.3 + a[p + 1] * 0.59 + a[p + 2] * 0.11) / 255;
    H[i] = d * (1.5 + lum * 1.5) + Math.sin((i % w) * 1.05) * Math.sin(((i / w) | 0) * 1.05) * 0.15;
  }
  const out = document.createElement("canvas"); out.width = w; out.height = h;
  const ctx = out.getContext("2d")!, img = ctx.createImageData(w, h), o = img.data;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x, dx = (H[i + 1] - H[i - 1]) * 1.6, dy = (H[i + w] - H[i - w]) * 1.6, n = 1 / Math.hypot(dx, dy, 1), p = i * 4;
    o[p] = (-dx * n * 0.5 + 0.5) * 255; o[p + 1] = (dy * n * 0.5 + 0.5) * 255; o[p + 2] = (n * 0.5 + 0.5) * 255; o[p + 3] = 255;
  }
  ctx.putImageData(img, 0, 0); return out;
}