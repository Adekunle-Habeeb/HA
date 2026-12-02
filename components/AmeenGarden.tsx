"use client";

import { useState } from "react";
import { sayAmeen } from "@/lib/ameen";

const duas = [
  {
    ar: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    tr: "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yunin waj‘alna lil-muttaqina imama.",
    en: "Our Lord, grant us spouses and children who are a comfort to our eyes, and make us leaders for the righteous.",
    ref: "Surah Al-Furqān · 25:74",
  },
  {
    ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    tr: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar.",
    en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    ref: "Surah Al-Baqarah · 2:201",
  },
  {
    ar: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    tr: "Rabbi inni lima anzalta ilayya min khayrin faqir.",
    en: "My Lord, truly I am in need of whatever good You send down to me.",
    ref: "Surah Al-Qaṣaṣ · 28:24",
  },
];

function Flower() {
  return (
    <svg viewBox="-30 -30 60 60" aria-hidden>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} className="petal" cx="0" cy="-13" rx="8" ry="14" transform={`rotate(${a})`} />
      ))}
      <circle className="core" r="6" />
    </svg>
  );
}

export default function AmeenGarden() {
  const [said, setSaid] = useState<boolean[]>(duas.map(() => false));
  const count = said.filter(Boolean).length;

  const say = (i: number) => {
    if (said[i]) return;
    setSaid((prev) => prev.map((v, k) => (k === i ? true : v)));
    sayAmeen();
    navigator.vibrate?.(14);
  };

  return (
    <section className="ameen-sec">
      <span className="eyebrow">Join us in dua</span>
      <h2 className="heading">Say Ameen for them</h2>
      <p className="ameen-sub">Read each dua, tap Ameen, and watch a garden bloom for the couple.</p>

      <div className="ameen-list">
        {duas.map((d, i) => (
          <article key={d.ref} className={`ameen-card${said[i] ? " said" : ""}`}>
            <div className="ameen-bloom" aria-hidden>
              <Flower />
            </div>
            <p className="ameen-ar" lang="ar" dir="rtl">{d.ar}</p>
            <p className="ameen-tr">{d.tr}</p>
            <p className="ameen-en">“{d.en}”</p>
            <p className="ameen-ref">{d.ref}</p>
            <button type="button" className="ameen-btn" onClick={() => say(i)} aria-pressed={said[i]}>
              {said[i] ? "Ameen ✓" : "Ameen"}
            </button>
          </article>
        ))}
      </div>

      <p className="ameen-line" aria-live="polite">
        {count === 0 && "Tap Ameen after each dua."}
        {count > 0 && count < duas.length && `${count} of ${duas.length} duas said. Keep going.`}
        {count === duas.length &&
          "Jazakumullahu khayran. May Allah accept your duas and answer them for you too. Ameen."}
      </p>
    </section>
  );
}