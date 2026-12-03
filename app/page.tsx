import Countdown from "@/components/Countdown";
import Experience from "@/components/Experience";
import Reveal from "@/components/Reveal";
import AddToCalendar from "@/components/AddToCalendar";
import Garland from "@/components/Garland";
import { Divider } from "@/components/Botanical";
import { Hourglass, Gazebo } from "@/components/Illustrations";
import { SweetOverlay, LoveDivider, HeartMark } from "@/components/SweetOverlay";
import Noor from "@/components/Noor";
import LaceFrame from "@/components/LaceFrame";
import Ambience from "@/components/Ambience";
import FloatingActions from "@/components/FloatingActions";
import AmeenGarden from "@/components/AmeenGarden";
import ScratchCard from "@/components/ScratchCard";
import GiftGame from "@/components/GiftGame";
import Hashtag from "@/components/Hashtag";
import { event } from "@/lib/event";

/* ——— program (edit the times to match your plan) ——— */
const schedule = [
  { time: "11:00 AM", icon: "🤲", title: "Opening dua", note: "We begin in the name of Allah" },
  { time: "11:10 AM", icon: "📖", title: "Reading from the Quran", note: "Verses to open our hearts" },
  { time: "11:30 AM", icon: "👨‍👩‍👧‍👦", title: "Introduction of families", note: "Two families, one joyful table" },
  { time: "12:00 PM", icon: "💍", title: "Arrival of the couple", note: "The moment everyone has waited for" },
  { time: "12:30 PM", icon: "🎙️", title: "Lecture", note: "Words of wisdom for a blessed home" },
  { time: "1:15 PM", icon: "💌", title: "Admonition to the couple", note: "Gentle advice from those who love you" },
  { time: "1:45 PM", icon: "🎁", title: "Gifts", note: "Presenting our love and best wishes" },
  { time: "2:30 PM", icon: "🎉", title: "Reception", note: "Food, fun and good company" },
];

const knows = [
  "⏰ Program starts promptly at 11:00 AM",
  "🅿️ Ample parking on site",
  "👨‍👩‍👧 Little ones are most welcome",
  "🕌 Separate prayer space available",
];

const reception = [
  { n: "01", icon: "🎶", title: "Entertainment", note: "Joyful moments from start to finish", bits: ["Nasheeds", "Performances", "Good company"], tone: "blush" },
  { n: "02", icon: "🍽️", title: "Food & Drinks", note: "A generous spread, made with love", bits: ["Plenty to eat", "Cool drinks", "Sweet treats"], tone: "sage" },
  { n: "03", icon: "🎲", title: "Games", note: "Fun for every age", bits: ["All ages", "Little prizes", "Lots of laughs"], tone: "gold" },
  { n: "04", icon: "📖", title: "Quran Galore", note: "Beautiful recitation to fill the day", bits: ["Recitation", "Reflection", "Barakah"], tone: "forest" },
];

const giftNote =
  "Your presence and duas are the greatest gift of all. If you would still like to honour us, choose a box below and give in whatever way feels right to you.";

const d = (n: number) => ({ "--d": n * 0.22 }) as React.CSSProperties;
const intl = (p: string) => `234${p.slice(1)}`;
const tag = "#AREMISI26";
const wa = (p: string) =>
  `https://wa.me/${intl(p)}?text=${encodeURIComponent(`Assalamu alaikum, I’m confirming my attendance at the Waleematun Nikaah of ${event.bride} & ${event.groom}. ${tag}`)}`;
const giftWa = `https://wa.me/${intl(event.rsvp[0].phone)}?text=${encodeURIComponent(`Assalamu alaikum, I would like to send a gift to ${event.bride} & ${event.groom}. ${tag}`)}`;
const [dd, mm, yyyy] = event.dateLabel.split(" ");
const embed = `https://maps.google.com/maps?q=${encodeURIComponent(`${event.venue}, ${event.address}`)}&z=16&output=embed`;

export default function Home() {
  return (
    <main>
      <noscript><style>{`.reveal,.line{opacity:1!important;transform:none!important}.gate{display:none}`}</style></noscript>
      <Experience />
      <Noor />
      <SweetOverlay />
      <Ambience />
      <FloatingActions />

      {/* 1 · Invitation */}
      <section className="stage">
        <Garland />
        <Garland mirror />
        <div className="arch">
          <i className="sparkle s1" aria-hidden />
          <i className="sparkle s2" aria-hidden />
          <i className="sparkle s3" aria-hidden />
          <p className="bismillah line" style={d(0)} lang="ar" dir="rtl">{event.bismillah}</p>
          <p className="small line" style={d(1)}>Families of</p>
          <p className="families line" style={d(1.4)}>{event.families}</p>
          <p className="small line" style={d(2.2)}>request the honour of your presence at the</p>
          <h2 className="occasion line" style={d(2.6)}>{event.occasion}</h2>
          <p className="small line" style={d(3.4)}>of their children</p>
          <h1 className="names">
            <span className="line" style={d(4)}>{event.bride}</span>
            <i className="line" style={d(4.6)} aria-hidden>&amp;</i>
            <span className="line" style={d(5)}>{event.groom}</span>
          </h1>
          <HeartMark className="line" style={d(5.6)} />
          <div className="when line" style={d(6)}>
            <p className="hijri">{event.hijri}</p>
            <p className="date">{event.dateLabel}</p>
            <p className="time">{event.timeLabel}</p>
          </div>
          <div className="tag-hero line" style={d(6.6)}>
            <Hashtag tag={tag} />
          </div>
        </div>
        <a className="cue line" style={d(7)} href="#day" aria-label="Scroll down">Scroll</a>
      </section>

      {/* 2 · The verse */}
      <section className="verse">
        <Reveal>
          <span className="verse-mark" aria-hidden>❝</span>
          <p className="ar" lang="ar" dir="rtl">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
          <p className="en">“And of His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them; and He placed between you affection and mercy.”</p>
          <p className="ref">Surah Ar-Rūm · 30:21</p>
          <LaceFrame />
        </Reveal>
      </section>

      {/* 3 · The date + countdown */}
      <section className="day" id="day">
        <Reveal>
          <span className="eyebrow">{event.hijri}</span>
          <div className="day-num" aria-label={event.dateLabel}>
            <span>{dd}</span>
            <div><b>{mm}</b><i>{yyyy}</i></div>
          </div>
          <p className="day-time">{event.timeLabel}</p>
          <p className="day-tag">{tag}</p>
        </Reveal>
        <Reveal className="day-count">
          <Hourglass />
          <h2 className="heading">To the big day</h2>
          <Countdown />
        </Reveal>
      </section>

      {/* 4 · How the day will unfold */}
      <section className="agenda" id="schedule">
        <Reveal>
          <span className="eyebrow">How the day will unfold</span>
          <h2 className="heading">A day made of moments</h2>
        </Reveal>
        <ol className="steps">
          {schedule.map((s, i) => (
            <Reveal key={s.title} style={{ "--d": i * 0.2 } as React.CSSProperties}>
              <li className="step">
                <span className="step-time">{s.time}</span>
                <span className="step-heart" aria-hidden><HeartMark /><b>{s.icon}</b></span>
                <span className="step-body"><b className="step-title">{s.title}</b><i className="step-note">{s.note}</i></span>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <div className="chips">
            {knows.map((k) => (<span className="chip" key={k}>{k}</span>))}
          </div>
        </Reveal>
      </section>

      {/* 4b · The reception */}
      <section className="rx" id="reception">
        <Reveal>
          <span className="eyebrow">After the nikah</span>
          <h2 className="heading">The Reception</h2>
          <p className="rx-sub">Stay, celebrate and enjoy the rest of the day with us.</p>
          <p className="rx-hint" aria-hidden>Scroll</p>
        </Reveal>
        <div className="rx-stack">
          {reception.map((r, i) => (
            <article key={r.title} className={`rx-card rx-${r.tone}`} style={{ "--i": i } as React.CSSProperties}>
              <span className="rx-n" aria-hidden>{r.n}</span>
              <span className="rx-icon" aria-hidden>{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.note}</p>
              <ul className="rx-bits">
                {r.bits.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      {/* 5 · Directions */}
      <section className="panel" id="venue">
        <Reveal>
          <Gazebo />
          <span className="eyebrow">The venue</span>
          <h2 className="big">{event.venue}</h2>
          <p className="addr">{event.address}</p>
          <div className="actions">
            <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn">Get directions</a>
            <AddToCalendar />
          </div>
        </Reveal>
        <Reveal>
          <iframe className="map" title={`Map to ${event.venue}`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </section>

      {/* 6 · Colour code */}
      <section className="pal">
        <Reveal>
          <Divider />
          <span className="eyebrow">Colour code</span>
          <div className="rings">
            {event.colours.map((c) => (<i key={c.name} style={{ background: c.hex }}>{c.name}</i>))}
          </div>
          <p className="note">Kindly dress in soft sage and blush.</p>
        </Reveal>
      </section>

      {/* 7 · From our hearts (gift game) */}
      <GiftGame note={giftNote} whatsapp={giftWa} />

      {/* 8 · Say Ameen */}
      <AmeenGarden />

      {/* 9 · Scratch to uncover a dua */}
      <ScratchCard>
        <p className="ar" lang="ar" dir="rtl">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
        <p className="tr">Barakallahu lakuma wa baraka ‘alaikuma wa jama‘a bainakuma fi khair.</p>
        <p className="en">“May Allah bless you both, shower His blessings upon you, and unite you both in goodness.”</p>
        <p className="ref">The Prophet’s ﷺ dua for newlyweds · Abu Dawud &amp; at-Tirmidhi</p>
      </ScratchCard>

      <LoveDivider />

      {/* 10 · RSVP */}
      <section className="rs" id="rsvp">
        <Reveal className="rs-head">
          <span className="eyebrow">Kindly respond</span>
          <h2 className="heading">RSVP</h2>
          <p className="rs-sub">A quick salaam is all it takes.</p>
        </Reveal>
        <Reveal className="rs-box">
          <ul className="rs-list">
            {event.rsvp.map((r) => (
              <li key={r.phone} className="rs-row">
                <span className="rs-info">
                  <b className="who">{r.name}</b>
                  <span className="num">{r.phone}</span>
                </span>
                <span className="rs-act">
                  <a className="pill" href={`tel:+${intl(r.phone)}`} aria-label={`Call ${r.name}`}>Call</a>
                  <a className="pill solid" href={wa(r.phone)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${r.name}`}>WhatsApp</a>
                </span>
              </li>
            ))}
          </ul>
          <p className="rs-tag">{tag}</p>
        </Reveal>
      </section>

      {/* 11 · Farewell */}
      <footer className="fin">
        <Divider />
        <p>We look forward to celebrating with you.</p>
        <p className="sig">{event.bride} &amp; {event.groom}</p>
        <p className="dua">Barakallahu lakuma wa baraka ‘alaikuma</p>
        <div className="fin-tag"><Hashtag tag={tag} /></div>
      </footer>

      <nav className="dock" aria-label="Quick actions">
        <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer">Directions</a>
        <a href="#schedule">The day</a>
        <a href="#gifts">Gifts</a>
        <a href="#rsvp">RSVP</a>
      </nav>
    </main>
  );
}