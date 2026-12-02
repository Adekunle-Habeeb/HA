"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export default function ScratchCard({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement | null>(null);
  const cv = useRef<HTMLCanvasElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const wrap = box.current;
    const canvas = cv.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let strokes = 0;

    const paint = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, "#e6d3a8");
      g.addColorStop(0.4, "#f9f0da");
      g.addColorStop(0.62, "#cfa964");
      g.addColorStop(1, "#e9d6ab");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, r.width, r.height);
      ctx.fillStyle = "rgba(30,59,43,.5)";
      ctx.font = "600 10px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("S C R A T C H   T O   R E V E A L", r.width / 2, r.height / 2 + 3);
      ctx.globalCompositeOperation = "destination-out";
    };

    const cleared = () => {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const step = 40 * 4;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += step) {
        total++;
        if (data[i] === 0) clear++;
      }
      return total ? clear / total : 0;
    };

    let last = { x: 0, y: 0 };

    const down = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      last = { x: e.clientX - r.left, y: e.clientY - r.top };
      canvas.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.arc(last.x, last.y, 17, 0, Math.PI * 2);
      ctx.fill();
    };

    const move = (e: PointerEvent) => {
      if (e.buttons === 0 && e.pointerType === "mouse") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      ctx.beginPath();
      ctx.lineWidth = 34;
      ctx.lineCap = "round";
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      last = { x, y };
      strokes++;
      if (strokes % 9 === 0 && cleared() > 0.55) setDone(true);
    };

    paint();
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    window.addEventListener("resize", paint);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      window.removeEventListener("resize", paint);
    };
  }, []);

  return (
    <section className="scratch-sec">
      <span className="eyebrow">For you</span>
      <h2 className="heading">A blessing, under gold</h2>
      <div ref={box} className={`scratch${done ? " is-done" : ""}`}>
        <div className="scratch-content">{children}</div>
        <canvas ref={cv} aria-hidden />
        {!done && (
          <button type="button" className="scratch-skip" onClick={() => setDone(true)}>
            Reveal without scratching
          </button>
        )}
      </div>
    </section>
  );
}
