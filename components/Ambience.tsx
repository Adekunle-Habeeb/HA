"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "waleemah:audio";
const MAX = 0.32;

function ramp(el: HTMLAudioElement, to: number, ms = 1400) {
  const from = el.volume;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / ms);
    el.volume = Math.max(0, Math.min(1, from + (to - from) * k));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Ambience({ src = "/audio/nasheed.mp3" }: { src?: string }) {
  const el = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  /* 1 · restore the saved choice after mount — never during render (SSR) */
  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    setPlaying(saved !== "off");
    setReady(true);
  }, []);

  /* 2 · unlock the element inside a real gesture */
  useEffect(() => {
    const a = el.current;
    if (!a) return;
    const unlock = () => {
      a.muted = true;
      a.play()
        .then(() => {
          a.pause();
          a.currentTime = 0;
          a.muted = false;
        })
        .catch(() => {});
      window.removeEventListener("pointerdown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  /* 3 · start only once the gate opens, and honour the saved choice */
  useEffect(() => {
    const a = el.current;
    if (!a || !ready) return;

    const start = () => {
      if (!playing || !a.paused) return;
      a.volume = 0;
      a.play()
        .then(() => ramp(a, MAX))
        .catch(() => {});
    };

    if (document.documentElement.dataset.gate === "open") start();

    const mo = new MutationObserver(() => {
      if (document.documentElement.dataset.gate === "open") start();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-gate"] });
    return () => mo.disconnect();
  }, [playing, ready]);

  const toggle = useCallback(() => {
    const a = el.current;
    if (!a) return;
    const next = !playing;
    setPlaying(next);
    window.localStorage.setItem(KEY, next ? "on" : "off");

    if (next) {
      a.volume = 0;
      a.play()
        .then(() => ramp(a, MAX, 900))
        .catch(() => {});
    } else {
      ramp(a, 0, 500);
      window.setTimeout(() => a.pause(), 520);
    }
  }, [playing]);

  return (
    <>
      <audio ref={el} src={src} loop preload="none" playsInline aria-hidden />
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
