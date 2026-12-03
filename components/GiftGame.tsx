"use client";

import { useState } from "react";
import { copyText } from "@/lib/copy";
import Hashtag from "@/components/Hashtag";

type BoxId = "dua" | "item" | "cash" | "surprise";

const accounts = [
  { bank: "PalmPay", number: "8141694043", name: "Adekunle Halimah" },
  { bank: "Opay", number: "8132187399", name: "Muhdawwal Aremu Eleshin" },
];

const boxes: { id: BoxId; icon: string; label: string }[] = [
  { id: "dua", icon: "🤲", label: "A Dua" },
  { id: "item", icon: "🎁", label: "A Gift" },
  { id: "cash", icon: "💌", label: "Cash" },
  { id: "surprise", icon: "✨", label: "Surprise" },
];

const wishes = [
  "May your home always smell of good food and good company.",
  "May every argument end with a laugh and a cup of tea.",
  "May Allah make your love grow quieter, deeper and stronger each year.",
  "May your table never be empty and your hearts never be heavy.",
];

export default function GiftGame({ note, whatsapp }: { note: string; whatsapp: string }) {
  const [opened, setOpened] = useState<BoxId[]>([]);
  const [active, setActive] = useState<BoxId | null>(null);
  const [wish, setWish] = useState(wishes[0]);
  const [copied, setCopied] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);

  const pick = (id: BoxId) => {
    setActive(id);
    setBurst((n) => n + 1);
    if (id === "surprise") setWish(wishes[Math.floor(Math.random() * wishes.length)]);
    setOpened((o) => (o.includes(id) ? o : [...o, id]));
    navigator.vibrate?.(14);
  };

  const copy = async (n: string) => {
    if (await copyText(n)) {
      setCopied(n);
      setTimeout(() => setCopied(null), 1800);
    }
  };

  const hearts = opened.length;
  const complete = hearts === boxes.length;

  return (
    <section className="gift" id="gifts">
      <span className="eyebrow">From our hearts</span>
      <h2 className="heading">Pick a gift box</h2>
      <p className="gift-intro">{note}</p>

      <div className="gboxes" role="group" aria-label="Choose a gift box">
        {boxes.map((b) => (
          <button
            key={b.id}
            type="button"
            className={`gbox${opened.includes(b.id) ? " seen" : ""}${active === b.id ? " on" : ""}`}
            onClick={() => pick(b.id)}
            aria-pressed={active === b.id}
          >
            <span className="gbox-icon" aria-hidden>{b.icon}</span>
            <span className="gbox-label">{b.label}</span>
          </button>
        ))}
      </div>

      <div className="gmeter" aria-live="polite">
        {boxes.map((b, i) => (
          <span key={b.id} className={i < hearts ? "full" : ""} aria-hidden>♥</span>
        ))}
        <p>
          {hearts === 0 && "Tap a box to open it."}
          {hearts > 0 && !complete && `${hearts} of ${boxes.length} boxes opened. Keep going.`}
          {complete && "🏅 Gift Giver badge unlocked. Jazakumullahu khayran!"}
        </p>
      </div>

      {active && (
        <div className="greveal" key={burst}>
          <div className="gburst" aria-hidden>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>♥</span>
            ))}
          </div>

          {active === "dua" && (
            <>
              <h3>The best gift costs nothing</h3>
              <p className="ar" lang="ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
              <p>Say this for us, and you have already given a lot.</p>
            </>
          )}

          {active === "item" && (
            <>
              <h3>Give anything you like</h3>
              <p>
                Whatever you give will be treasured. Let us know on WhatsApp so we can say thank you
                properly.
              </p>
              <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
                Tell us on WhatsApp
              </a>
            </>
          )}

          {active === "cash" && (
            <>
              <h3>Send a cash gift</h3>
              <p>Tap a number to copy it.</p>
              <ul className="accts">
                {accounts.map((a) => (
                  <li key={a.number}>
                    <b>{a.bank}</b>
                    <span>{a.name}</span>
                    <button type="button" className="acct-copy" onClick={() => copy(a.number)}>
                      {copied === a.number ? "Copied ✓" : a.number}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {active === "surprise" && (
            <>
              <h3>A wish for you</h3>
              <p className="wish">“{wish}”</p>
              <p>Tap the box again for another.</p>
            </>
          )}
        </div>
      )}

      <div className="gift-tag">
        <p>Share your moments with</p>
        <Hashtag />
      </div>
    </section>
  );
}