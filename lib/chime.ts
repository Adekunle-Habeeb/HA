let ctx: AudioContext | null = null;

export function chime(freq = 880, dur = 0.95) {
  if (typeof window === "undefined") return;
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;

  ctx ??= new AC();
  if (ctx.state === "suspended") void ctx.resume();

  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, now);
  out.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
  out.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  out.connect(ctx.destination);

  [1, 2.01].forEach((mult, i) => {
    const osc = ctx!.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * mult, now);
    const g = ctx!.createGain();
    g.gain.value = i === 0 ? 1 : 0.28;
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  });
}
// a soft three-note chord, played as a gentle arpeggio
export function chord(freqs: number[] = [523.25, 659.25, 783.99, 1046.5], dur = 1.7, gap = 110) {
  freqs.forEach((f, i) => setTimeout(() => chime(f, dur), i * gap));
}