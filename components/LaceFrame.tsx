"use client";

import { useEffect, useRef } from "react";

const corners = ["tl", "tr", "bl", "br"] as const;

export default function LaceFrame({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("drawn");
            io.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={`lace ${className}`.trim()} aria-hidden>
      {corners.map((p) => (
        <svg key={p} className={p} viewBox="0 0 64 64" fill="none">
          <path pathLength={1} d="M2 62V26C2 12 12 2 26 2h36" stroke="currentColor" strokeWidth="1" />
          <path pathLength={1} d="M10 62V28c0-10 8-18 18-18h34" stroke="currentColor" strokeWidth=".6" opacity=".7" />
          <path pathLength={1} d="M18 22c6-8 14-8 20 0-6 8-14 8-20 0Z" stroke="currentColor" strokeWidth=".6" opacity=".5" />
        </svg>
      ))}
    </div>
  );
}
