import type { CSSProperties } from "react";

/** Floating CSS hearts — place once inside <main> of the wedding page. */
export function SweetOverlay() {
  return (
    <div className="hearts" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties} />
      ))}
    </div>
  );
}

/** A little heart divider for between sections. */
export function LoveDivider() {
  return (
    <div className="love-divider" aria-hidden="true">
      <i>♥</i>
    </div>
  );
}

/** A small inline heart ornament (accepts className/style like a normal element). */
export function HeartMark(props: { className?: string; style?: CSSProperties }) {
  return (
    <span className={`heart-mark ${props.className ?? ""}`} style={props.style} aria-hidden="true">
      <svg viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <path d="M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 20.6 6.1-8.6 16-11.5 16-20.6C32 3.8 28.2 0 23.6 0z" />
      </svg>
    </span>
  );
}
