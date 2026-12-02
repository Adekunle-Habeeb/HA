"use client";
import { useEffect, useRef } from "react";
import { paintFlora } from "@/lib/paint";

export default function Garland({ mirror = false }: { mirror?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    c.width = 620; c.height = 1400;
    paintFlora(c.getContext("2d")!, 620, 1400, mirror, mirror ? 23 : 11);
  }, [mirror]);
  return <canvas ref={ref} className={`garland ${mirror ? "r" : "l"}`} aria-hidden />;
}
