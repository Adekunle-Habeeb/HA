"use client";

import { useState } from "react";
import { copyText } from "@/lib/copy";

export default function Hashtag({ tag = "#AREMISI26" }: { tag?: string }) {
  const [copied, setCopied] = useState(false);

  const go = async () => {
    if (await copyText(tag)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button type="button" className="hashtag-btn" onClick={go} aria-label={`Copy hashtag ${tag}`}>
      <span>{tag}</span>
      <small aria-live="polite">{copied ? "Copied ✓" : "Tap to copy"}</small>
    </button>
  );
}