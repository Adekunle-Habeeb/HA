type P = [number, number];
const bez = (p: P[], t: number): P => {
  const u = 1 - t;
  return [0, 1].map((i) => u*u*u*p[0][i] + 3*u*u*t*p[1][i] + 3*u*t*t*p[2][i] + t*t*t*p[3][i]) as P;
};
const f = (n: number) => n.toFixed(1);

export function Leaf({ x, y, rot, s, deep }: { x: number; y: number; rot: number; s: number; deep?: boolean }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s})`}>
      <path d="M0 0C8-11 26-11 40 0 26 11 8 11 0 0Z" fill={deep ? "#9fbea4" : "#b8d0ba"} stroke="#7f9e86" strokeOpacity=".55" strokeWidth=".6" />
      <path d="M2 0H36" stroke="#7f9e86" strokeOpacity=".6" strokeWidth=".6" />
    </g>
  );
}

export function Bloom({ x, y, r, fill = "#f4cdd2", inner = "#eeb1ba" }: { x: number; y: number; r: number; fill?: string; inner?: string }) {
  const ring = (k: number, rx: number, ry: number, off: number, c: string, o: number) =>
    [0, 1, 2, 3, 4].map((i) => (
      <ellipse key={`${k}${i}`} cx={0} cy={-r * k} rx={r * rx} ry={r * ry} fill={c} opacity={o}
        stroke="#b98b76" strokeOpacity=".3" strokeWidth=".6" transform={`rotate(${i * 72 + off})`} />
    ));
  return (
    <g transform={`translate(${f(x)} ${f(y)})`}>
      {ring(0.55, 0.5, 0.62, 0, fill, 0.95)}
      {ring(0.3, 0.34, 0.42, 36, inner, 0.75)}
      <circle r={r * 0.15} fill="#d9b66a" />
    </g>
  );
}

const S1: P[] = [[30, -10], [150, 40], [60, 230], [170, 430]];
const S2: P[] = [[110, 70], [210, 100], [270, 170], [248, 270]];

export function Spray({ className = "" }: { className?: string }) {
  const leaves = Array.from({ length: 11 }, (_, k) => {
    const t = 0.1 + k * 0.085;
    const [x, y] = bez(S1, t), [x2, y2] = bez(S1, t + 0.01);
    const a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
    return <Leaf key={k} x={x} y={y} rot={a + (k % 2 ? 42 : -42)} s={0.7 + ((k * 7) % 5) * 0.12} deep={k % 3 === 0} />;
  });
  const berries = Array.from({ length: 12 }, (_, k) => {
    const [x, y] = bez(S2, 0.1 + k * 0.075);
    return <circle key={k} cx={f(x + (k % 2 ? 7 : -6))} cy={f(y + ((k * 3) % 5))} r={2.4 + (k % 3) * 0.7} fill={k % 2 ? "#fbf3f1" : "#f4cdd2"} stroke="#b98b76" strokeOpacity=".3" strokeWidth=".5" />;
  });
  const at = (t: number, s: P[] = S1) => bez(s, t);
  return (
    <div className={`spray ${className}`} aria-hidden>
      <svg viewBox="0 0 320 460">
        <path d="M30-10C150 40 60 230 170 430" fill="none" stroke="#8aa68f" strokeWidth="1.6" />
        <path d="M110 70C210 100 270 170 248 270" fill="none" stroke="#8aa68f" strokeWidth="1.1" />
        {leaves}
        <Leaf x={at(0.45, S2)[0]} y={at(0.45, S2)[1]} rot={20} s={0.6} />
        <Leaf x={at(0.75, S2)[0]} y={at(0.75, S2)[1]} rot={60} s={0.55} deep />
        {berries}
        <Bloom x={at(0.3)[0]} y={at(0.3)[1]} r={24} />
        <Bloom x={at(0.58)[0]} y={at(0.58)[1]} r={17} fill="#fbf3f1" inner="#f2d3d6" />
        <Bloom x={at(0.82)[0]} y={at(0.82)[1]} r={21} />
        <Bloom x={at(0.04)[0] + 8} y={at(0.04)[1] + 14} r={40} fill="#fbf3f1" inner="#f2d3d6" />
      </svg>
    </div>
  );
}

export function Divider() {
  return (
    <svg className="divider" viewBox="0 0 200 30" aria-hidden>
      <path d="M10 15H80M120 15H190" stroke="#b98b76" strokeOpacity=".55" />
      <Leaf x={84} y={15} rot={180} s={0.4} />
      <Leaf x={116} y={15} rot={0} s={0.4} />
      <Bloom x={100} y={15} r={9} />
    </svg>
  );
}

export function Bow() {
  const loop = "M200 150C150 40 40 55 30 118C25 178 120 195 200 158Z";
  const tail = "M192 158C175 215 140 262 104 292L150 282L168 298C186 250 200 205 208 165Z";
  return (
    <svg viewBox="0 0 400 310" className="bow-svg">
      <defs>
        <linearGradient id="rib" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d3e4d4" /><stop offset=".55" stopColor="#b8d0ba" /><stop offset="1" stopColor="#97b49b" />
        </linearGradient>
        <filter id="sh"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#3d5a47" floodOpacity=".28" /></filter>
      </defs>
      <g filter="url(#sh)" stroke="#7f9e86" strokeOpacity=".5" strokeWidth="1">
        <path d={tail} fill="url(#rib)" />
        <path d={tail} fill="url(#rib)" transform="translate(400 0) scale(-1 1)" />
        <path d={loop} fill="url(#rib)" />
        <path d={loop} fill="url(#rib)" transform="translate(400 0) scale(-1 1)" />
        <path d="M200 150C140 100 80 95 50 120M200 150C140 140 90 150 60 150M200 150C260 100 320 95 350 120M200 150C260 140 310 150 340 150" fill="none" strokeOpacity=".35" />
        <rect x="176" y="126" width="48" height="52" rx="20" fill="url(#rib)" />
      </g>
    </svg>
  );
}
