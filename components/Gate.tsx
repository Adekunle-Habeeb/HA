"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Spray, Bow } from "./Botanical";
import { event } from "@/lib/event";

const GateScene = dynamic(() => import("./GateScene"), { ssr: false });

export default function Gate() {
  const [state, setState] = useState<"closed" | "opening" | "done">("closed");
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  const open = () => {
    if (state !== "closed") return;
    setState("opening");
    document.documentElement.dataset.gate = "opening";
    setTimeout(() => {
      setState("done");
      document.documentElement.dataset.gate = "open";
    }, 3000);
  };

  if (state === "done") return null;
  return (
    <div className={`gate ${state} ${ready ? "ready" : ""}`} role="dialog" aria-label="Wedding invitation">
      {fallback ? (
        <>
          {(["l", "r"] as const).map((s) => (
            <div key={s} className={`door ${s}`}>
              <Spray className={s === "l" ? "tl" : "tr"} />
              <Spray className={s === "l" ? "bl" : "br"} />
            </div>
          ))}
          <div className="bow"><Bow /></div>
        </>
      ) : (
        <GateScene opening={state === "opening"} onReady={() => setReady(true)} onFail={() => { setFallback(true); setReady(true); }} />
      )}
      <div className="gate-names">{event.bride} &amp; {event.groom}</div>
      <p className="tap">Tap to open</p>
      <button className="cover" onClick={open} aria-label="Open the invitation" />
    </div>
  );
}
