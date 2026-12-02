"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { chord } from "@/lib/chime";

type Props = { children: ReactNode; eyebrow?: string; title?: string };

const COLS = 16;
const ROWS = 10;
const BRUSH = 18; // brush radius in px
const THRESHOLD = 0.6; // share of the foil that must be scratched

export default function ScratchCard({
  children,
  eyebrow = "A prayer for you",
  title = "Scratch to uncover a dua",
}: Props) {
  const box = useRef<HTMLDivElement | null>(null);
  const cv = useRef<HTMLCanvasElement | null>(null);
  const doneRef = useRef(false);
  const [done, setDone] = useState(false);

  const reveal = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    chord();
    navigator.vibrate?.(20);
  }, []);

  useEffect(() => {
    const wrap = box.current;
    const canvas = cv.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const hit = new Set<number>();
    let w = 0;
    let h = 0;
    let last = { x: 0, y: 0 };
    let drawing = false;

    const paint = () => {
      const r = wrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      w = r.width;
      h = r.height;
      hit.clear();
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      // gold foil
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#e6d3a8");
      g.addColorStop(0.35, "#f9f0da");
      g.addColorStop(0.6, "#cfa964");
      g.addColorStop(1, "#e9d6ab");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // glitter
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.5})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // inner frame + label
      ctx.strokeStyle = "rgba(138,95,67,.4)";
      ctx.lineWidth = 1;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-serif").trim();
      ctx.font = `600 11px ${[fam, "Georgia", "serif"].filter(Boolean).join(", ")}`;
      ctx.fillStyle = "rgba(60,45,25,.65)";
      ctx.textAlign = "center";
      ctx.fillText("✦   S C R A T C H   T O   U N C O V E R   A   P R A Y E R   ✦", w / 2, h / 2);

      // from here on, drawing ERASES the foil (fully opaque colour = full erase)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "#000";
      ctx.strokeStyle = "#000";
      ctx.lineWidth = BRUSH * 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };

    // cheap coverage check: mark grid cells the brush has touched
    const mark = (x: number, y: number) => {
      const cw = w / COLS;
      const ch = h / ROWS;
      const reach = (BRUSH + 8) ** 2;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const dx = (c + 0.5) * cw - x;
          const dy = (r + 0.5) * ch - y;
          if (dx * dx + dy * dy < reach) hit.add(r * COLS + c);
        }
      }
      return hit.size / (COLS * ROWS);
    };

    const point = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const down = (e: PointerEvent) => {
      drawing = true;
      last = point(e);
      canvas.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.arc(last.x, last.y, BRUSH, 0, Math.PI * 2);
      ctx.fill();
      mark(last.x, last.y);
    };

    const move = (e: PointerEvent) => {
      if (!drawing) return;
      const p = point(e);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      if (mark(p.x, p.y) >= THRESHOLD) reveal();
    };

    const up = () => {
      drawing = false;
    };

    paint();
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    // repaint only if the size really changed, and never after it's revealed
    const ro = new ResizeObserver(() => {
      if (doneRef.current) return;
      const r = wrap.getBoundingClientRect();
      if (Math.abs(r.width - w) < 1 && Math.abs(r.height - h) < 1) return;
      paint();
    });
    ro.observe(wrap);

    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      ro.disconnect();
    };
  }, [reveal]);

  return (
    <section className="blessing-sec">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="heading">{title}</h2>
      <div ref={box} className={`blessing${done ? " is-done" : ""}`}>
        <div className="blessing-content">{children}</div>
        <canvas ref={cv} aria-hidden />
      </div>
    </section>
  );
}