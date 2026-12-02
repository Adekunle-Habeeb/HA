"use client";
import { useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";

/**
 * Reveal — fades content in the first time it scrolls into view.
 *
 * Accepts every normal div/li attribute (style, id, onClick, aria-*, …),
 * so wrappers like <Reveal style={{ "--d": 0.4 } as CSSProperties}> type-check.
 * Optional extras:
 *   as        — element to render (default "div"); use as="li" inside <ol>/<ul>
 *   threshold — how much must be visible before revealing (default 0.2)
 *   delay     — extra transition delay in ms once visible (default 0)
 * Falls back to showing content immediately when IntersectionObserver is
 * unavailable or the user prefers reduced motion — content is never hidden
 * from anyone.
 */
type RevealProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode;
  as?: ElementType;
  threshold?: number;
  delay?: number;
};

export default function Reveal({
  children,
  className = "",
  as,
  threshold = 0.2,
  delay = 0,
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // No observer (old browsers / jsdom) or motion is reduced → show it now.
    if (reduce || typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        if (delay > 0) el.style.transitionDelay = `${delay}ms`;
        el.classList.add("in");
        io.disconnect();
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, delay]);

  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={style as CSSProperties | undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
