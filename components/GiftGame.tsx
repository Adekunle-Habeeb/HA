"use client";

import { useRef, useState } from "react";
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

const giftIdeas = [
  "🍳 Kitchen utensils",
  "🏠 Home décor",
  "🛏️ Bedding & linens",
  "🍽️ Dinnerware & cookware",
  "🔌 Small appliances",
  "📖 Qurans & prayer mats",
];

const group = (n: string) => `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;

export default function GiftGame({ note, whatsapp }: { note: string; whatsapp: string }) {
  const [open, setOpen] = useState<BoxId[]>([]);
  const [seen, setSeen] = useState<BoxId[]>([]);
  const [wish, setWish] = useState(wishes[0]);
  const [copied, setCopied] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const track = useRef<HTMLDivElement | null>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  const newWish = () => setWish(wishes[Math.floor(Math.random() * wishes.length)]);

  const unwrap = (id: BoxId, i: number) => {
    setOpen((o) => (o.includes(id) ? o : [...o, id]));
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
    if (id === "surprise") newWish();
    navigator.vibrate?.(14);
    cards.current[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const wrapUp = (id: BoxId) => setOpen((o) => o.filter((x) => x !== id));

  const copy = async (n: string) => {
    if (await copyText(n)) {
      setCopied(n);
      navigator.vibrate?.(18);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const onScroll = () => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const a = el.children[0] as HTMLElement;
    const b = el.children[1] as HTMLElement;
    const step = b.offsetLeft - a.offsetLeft;
    if (step > 0) setIdx(Math.max(0, Math.min(boxes.length - 1, Math.round(el.scrollLeft / step))));
  };

  const goTo = (i: number) =>
    cards.current[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

  const count = seen.length;
  const complete = count === boxes.length;

  return (
    <section className="gift" id="gifts">
      <span className="eyebrow">From our hearts</span>
      <h2 className="heading">Pick a gift box</h2>
      <p className="gift-intro">{note}</p>
      <p className="gx-hint" aria-hidden>Swipe to browse · tap to unwrap</p>

      <div className="gx" ref={track} onScroll={onScroll}>
        {boxes.map((b, i) => {
          const isOpen = open.includes(b.id);
          return (
            <div
              key={b.id}
              ref={(el) => { cards.current[i] = el; }}
              className={`gx-card gx-t-${b.id}${isOpen ? " open" : ""}`}
              style={{ "--k": i } as React.CSSProperties}
            >
              <div className="gx-inner">
                {/* front: the wrapped box */}
                <button
                  type="button"
                  className="gx-face gx-front"
                  onClick={() => unwrap(b.id, i)}
                  aria-label={`Unwrap the ${b.label} box`}
                  aria-hidden={isOpen}
                  tabIndex={isOpen ? -1 : 0}
                >
                  <span className="gx-bow" aria-hidden />
                  <span className="gx-emblem" aria-hidden>{b.icon}</span>
                  <span className="gx-name">
                    <b>{b.label}</b>
                    <small>Tap to unwrap</small>
                  </span>
                </button>

                {/* back: what's inside */}
                <div className="gx-face gx-back" aria-hidden={!isOpen}>
                  {isOpen && (
                    <>
                      <div className="gburst" aria-hidden>
                        {Array.from({ length: 8 }).map((_, k) => (
                          <span key={k} style={{ "--i": k } as React.CSSProperties}>♥</span>
                        ))}
                      </div>

                      {b.id === "dua" && (
                        <>
                          <h3>The best gift costs nothing</h3>
                          <p className="ar" lang="ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
                          <p>Say this for us, and you have already given a lot.</p>
                        </>
                      )}

                      {b.id === "item" && (
                        <>
                          <h3>Give anything you like</h3>
                          <p>Whatever you give will be treasured. A few ideas:</p>
                          <ul className="ideas">
                            {giftIdeas.map((g) => (<li key={g}>{g}</li>))}
                          </ul>
                          <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer">
                            Tell us on WhatsApp
                          </a>
                        </>
                      )}

                      {b.id === "cash" && (
                        <>
                          <span className="cash-eyebrow">A cash gift</span>
                          <h3>Send with love</h3>
                          <ul className="accts">
                            {accounts.map((a, n) => (
                              <li key={a.number}>
                                <button
                                  type="button"
                                  className={`bank bank-${n}${copied === a.number ? " copied" : ""}`}
                                  onClick={() => copy(a.number)}
                                  aria-label={`Copy ${a.bank} account number ${a.number}`}
                                >
                                  <span className="bank-top">
                                    <span className="bank-brand">
                                      <i className="bank-logo" aria-hidden>{a.bank[0]}</i>
                                      <b>{a.bank}</b>
                                    </span>
                                    <svg className="bank-wave" viewBox="0 0 24 24" aria-hidden>
                                      <path d="M8 7c2.500 3 2.500 7 0 10M12 5c3.800 4.200 3.800 9.800 0 14M16 3c5 5.500 5 12.500 0 18" />
                                    </svg>
                                  </span>
                                  <span className="bank-num">{group(a.number)}</span>
                                  <span className="bank-bot">
                                    <span className="bank-name">
                                      <small>Account name</small>
                                      {a.name}
                                    </span>
                                    <em aria-live="polite">{copied === a.number ? "Copied ✓" : "Copy"}</em>
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                          <p className="cash-note">Tap a card to copy, then paste it in your banking app.</p>
                        </>
                      )}

                      {b.id === "surprise" && (
                        <>
                          <h3>A wish for you</h3>
                          <p className="wish">“{wish}”</p>
                          <button type="button" className="gx-again" onClick={newWish}>Another wish</button>
                        </>
                      )}

                      <button type="button" className="gx-close" onClick={() => wrapUp(b.id)}>
                        ↺ Wrap it up
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="gx-dots" role="group" aria-label="Gift boxes">
        {boxes.map((b, i) => (
          <button
            key={b.id}
            type="button"
            className={`${i === idx ? "on" : ""}${seen.includes(b.id) ? " seen" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to ${b.label}`}
          />
        ))}
      </div>

      <div className="gmeter" aria-live="polite">
        {boxes.map((b, i) => (
          <span key={b.id} className={i < count ? "full" : ""} aria-hidden>♥</span>
        ))}
        <p>
          {count === 0 && "Unwrap a box to begin."}
          {count > 0 && !complete && `${count} of ${boxes.length} boxes unwrapped. Keep going.`}
          {complete && "🏅 Gift Giver badge unlocked. Jazakumullahu khayran!"}
        </p>
      </div>

      <div className="gift-tag">
        <p>Share your moments with</p>
        <Hashtag />
      </div>
    </section>
  );
}