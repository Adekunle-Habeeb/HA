const WIS = Array.from({ length: 26 }, (_, i) => ({ x: 18 + (i * 37) % 104, y: 40 + ((i * 53) % 46), r: 3 + (i % 3) }));

export function Hourglass() {
  return (
    <svg className="illus" viewBox="0 0 120 170" aria-hidden>
      <defs>
        <linearGradient id="hg-w" x1="0" x2="1"><stop offset="0" stopColor="#8a5f43" /><stop offset=".5" stopColor="#d9b66a" /><stop offset="1" stopColor="#8a5f43" /></linearGradient>
        <linearGradient id="hg-g" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset=".5" stopColor="#e8f0ea" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity=".65" /></linearGradient>
        <linearGradient id="hg-s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f0d9a0" /><stop offset="1" stopColor="#d1ad66" /></linearGradient>
      </defs>
      <ellipse cx="60" cy="158" rx="42" ry="6" fill="#6b4a3a" opacity=".18" />
      <path d="M32 24C32 62 54 66 60 78C66 66 88 62 88 24Z" fill="url(#hg-g)" stroke="#b98b76" strokeOpacity=".6" />
      <path d="M32 140C32 102 54 98 60 86C66 98 88 102 88 140Z" fill="url(#hg-g)" stroke="#b98b76" strokeOpacity=".6" />
      <path d="M44 48C50 56 56 60 60 64C64 60 70 56 76 48Z" fill="url(#hg-s)" />
      <path d="M60 64V100" stroke="#d1ad66" strokeWidth="1.2" />
      <path d="M38 140C46 112 74 112 82 140Z" fill="url(#hg-s)" />
      <rect x="26" y="14" width="68" height="10" rx="4" fill="url(#hg-w)" /><rect x="26" y="140" width="68" height="10" rx="4" fill="url(#hg-w)" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={30 + i * 6} cy={150 + (i % 2) * 2} rx="12" ry="5" fill="#a9c4ad" transform={`rotate(${-30 + i * 25} ${30 + i * 6} 150)`} />)}
      <circle cx="84" cy="150" r="7" fill="#f6d3d8" stroke="#c98f94" strokeOpacity=".5" /><circle cx="84" cy="150" r="2.2" fill="#d9b66a" />
    </svg>
  );
}

export function Gazebo() {
  return (
    <svg className="illus" viewBox="0 0 140 150" aria-hidden>
      <defs>
        <linearGradient id="gz-r" x1="0" x2="1"><stop offset="0" stopColor="#e9e2d6" /><stop offset="1" stopColor="#c9bfae" /></linearGradient>
        <linearGradient id="gz-c" x1="0" x2="1"><stop offset="0" stopColor="#f6f1e8" /><stop offset="1" stopColor="#d6ccbb" /></linearGradient>
      </defs>
      <ellipse cx="70" cy="138" rx="56" ry="8" fill="#6f8f72" opacity=".35" />
      <path d="M72 42C72 30 80 24 90 22" fill="none" stroke="#8aa68f" strokeWidth="1.2" />
      <path d="M18 56L70 16L122 56Z" fill="url(#gz-r)" stroke="#a89c88" strokeOpacity=".6" />
      <rect x="22" y="56" width="96" height="6" fill="url(#gz-c)" />
      {[28, 52, 76, 100].map((x) => <rect key={x} x={x} y="62" width="8" height="70" rx="2" fill="url(#gz-c)" stroke="#b9ad98" strokeOpacity=".5" />)}
      <rect x="22" y="130" width="96" height="6" rx="2" fill="#d6ccbb" />
      <path d="M58 136C60 118 66 108 70 100C74 108 80 118 82 136Z" fill="#e8dcc6" opacity=".8" />
      {WIS.map((w, i) => (
        <g key={i}>
          <path d={`M${w.x} ${w.y - 12}V${w.y}`} stroke="#8aa68f" strokeWidth=".7" />
          <circle cx={w.x} cy={w.y} r={w.r} fill={i % 3 ? "#b9a3d6" : "#d9c9ee"} opacity=".9" />
          <circle cx={w.x + 2} cy={w.y + 4} r={w.r - 1} fill="#a48cc6" opacity=".8" />
        </g>
      ))}
      <path d="M14 112C26 100 34 104 38 116C26 120 18 118 14 112ZM102 116C106 104 116 102 126 112C118 120 108 120 102 116Z" fill="#a9c4ad" stroke="#7f9e86" strokeOpacity=".5" />
    </svg>
  );
}