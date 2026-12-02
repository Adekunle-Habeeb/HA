"use client";

import { useState } from "react";
import { chime } from "@/lib/chime";

const duas = [
  "Barakallahu lakuma wa baraka ‘alaikuma wa jama‘a bainakuma fi khair.",
  "May your home be full of sukoon, and your love a quiet sadaqah.",
  "May Allah keep you gentle with one another, all your days.",
];

export default function LanternDuas() {
  const [lit, setLit] = useState<boolean[]>([false, false, false]);

  const light = (i: number) => {
    if (lit[i]) return;
    setLit((prev) => prev.map((v, idx) => (idx === i ? true : v)));
    chime(659 + i * 111, 1.1);
    navigator.vibrate?.(14);
  };

  const count = lit.filter(Boolean).length;

  return (
    <section className="lantern-sec">
      <span className="eyebrow">A small gesture</span>
      <h2 className="heading">Light a lantern for them</h2>
      <div className="lanterns">
        <div className="lantern-row">
          {duas.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`lantern${lit[i] ? " lit" : ""}`}
              onClick={() => light(i)}
              aria-pressed={lit[i]}
              aria-label={`Light lantern ${i + 1}`}
            >
              <svg viewBox="0 0 48 74" aria-hidden>
                <path d="M24 1v7" stroke="currentColor" strokeWidth="1.1" />
                <path d="M13 9h22" stroke="currentColor" strokeWidth="1.1" />
                <path
                  className="lantern-body"
                  d="M15 9c-3 6-5 12-5 20s2 14 5 20h18c3-6 5-12 5-20s-2-14-5-20Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path d="M19 52v6M24 52v9M29 52v6" stroke="currentColor" strokeWidth="1" />
                <circle className="lantern-flame" cx="24" cy="30" r="4.5" />
              </svg>
            </button>
          ))}
        </div>
        <p className="lantern-line" aria-live="polite">
          {count === 0 && "Tap a lantern to send a dua."}
          {count === 1 && duas[0]}
          {count === 2 && duas[1]}
          {count === 3 && "Three lanterns lit — may your duas find their way."}
        </p>
      </div>
    </section>
  );
}
