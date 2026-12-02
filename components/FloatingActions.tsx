"use client";

import { useEffect, useRef, useState } from "react";
import { event } from "@/lib/event";

const intl = (p: string) => `234${p.slice(1)}`;

export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onTap = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onTap);
    };
  }, []);

  const share = async () => {
    const url = window.location.href;
    const text = `${event.occasion} — ${event.bride} & ${event.groom}, ${event.dateLabel}`;
    navigator.vibrate?.(10);
    try {
      if (navigator.share) await navigator.share({ title: text, text, url });
      else await navigator.clipboard.writeText(url);
    } catch {
      /* guest dismissed the sheet — nothing to do */
    }
    setOpen(false);
  };

  const dua = () => {
    const to = event.rsvp[0]?.phone ?? "";
    const text = `Assalamu alaikum — congratulations to ${event.bride} & ${event.groom}. May Allah bless their union. Sending my duas.`;
    window.open(
      `https://wa.me/${intl(to)}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpen(false);
  };

  return (
    <div ref={box} className={`fab${open ? " is-open" : ""}`}>
      <div className="fab-list">
        <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer">
          Directions
        </a>
        <button type="button" onClick={share}>
          Share invite
        </button>
        <button type="button" onClick={dua}>
          Send a dua
        </button>
      </div>
      <button
        type="button"
        className="fab-main"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="More actions"
      >
        <span aria-hidden>✿</span>
      </button>
    </div>
  );
}
