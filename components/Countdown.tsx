"use client";
import { useEffect, useState } from "react";
import { event } from "@/lib/event";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className="countdown" aria-hidden style={{ minHeight: 64 }} />;
  const diff = new Date(event.startsAt).getTime() - now;
  if (diff <= 0) return <p className="countdown-done">Today is the day. Alhamdulillah.</p>;

  const p = parts(diff);
  return (
    <div className="countdown" role="timer" aria-label="Time until the Nikaah">
      {(Object.keys(p) as (keyof typeof p)[]).map((k) => (
        <div key={k}>
          <span className="num">{String(p[k]).padStart(2, "0")}</span>
          <span className="unit">{k}</span>
        </div>
      ))}
    </div>
  );
}
