"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "waleemah:audio";
const MAX = 0.5;

function ramp(el: HTMLAudioElement, to: number, ms = 1400) {
  const from = el.volume;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / ms);
    try {
      el.volume = Math.max(0, Math.min(1, from + (to - from) * k));
    } catch {}
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Ambience({ src = "/audio/nasheed.mp3" }: { src?: string }) {
  const el = useRef<HTMLAudioElement | null>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(true);

  const begin = useCallback(() => {
    const a = el.current;
    if (!a || !wanted.current || !a.paused) return;
    a.muted = false;
    a.volume = 0;
    a.play()
      .then(() => ramp(a, MAX))
      .catch((err) => console.warn("Nasheed could not play:", err));
  }, []);

  /* restore the saved choice, then start on the guest's first tap */
  useEffect(() => {
    const off = window.localStorage.getItem(KEY) === "off";
    wanted.current = !off;
    setPlaying(!off);

    const onTap = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest?.(".music")) return; // the music button handles itself
      begin();
      cleanup();
    };
    const cleanup = () => {
      window.removeEventListener("pointerup", onTap);
      window.removeEventListener("click", onTap);
      window.removeEventListener("keydown", onTap);
    };
    window.addEventListener("pointerup", onTap);
    window.addEventListener("click", onTap);
    window.addEventListener("keydown", onTap);

    // fallback: if the gate opens by any other route, try again
    const mo = new MutationObserver(() => {
      if (document.documentElement.dataset.gate === "open") begin();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-gate"] });

    return () => {
      cleanup();
      mo.disconnect();
    };
  }, [begin]);

  const toggle = useCallback(() => {
    const a = el.current;
    if (!a) return;
    const next = !wanted.current;
    wanted.current = next;
    setPlaying(next);
    window.localStorage.setItem(KEY, next ? "on" : "off");

    if (next) {
      a.muted = false;
      a.volume = 0;
      a.play()
        .then(() => ramp(a, MAX, 900))
        .catch((err) => console.warn("Nasheed could not play:", err));
    } else {
      ramp(a, 0, 500);
      window.setTimeout(() => a.pause(), 520);
    }
  }, []);

  return (
    <>
      <audio ref={el} src={src} loop preload="auto" playsInline aria-hidden />
      <button
        type="button"
        className={`music${playing ? " is-on" : ""}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Turn the nasheed off" : "Turn the nasheed on"}
      >
        <span className="music-disc" aria-hidden>♪</span>
      </button>
    </>
  );
}