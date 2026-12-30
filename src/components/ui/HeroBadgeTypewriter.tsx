"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Landmark } from "lucide-react";
import type { SupportedLanguage } from "@/lib/config";

function segmentGraphemes(text: string, lang: SupportedLanguage): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(lang === "hi" ? "hi-IN" : "en-US", {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export function HeroBadgeTypewriter({
  lang,
  text,
}: {
  lang: SupportedLanguage;
  text: string;
}) {
  const segments = useMemo(() => segmentGraphemes(text, lang), [text, lang]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= segments.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 35);

    return () => clearInterval(timer);
  }, [segments.length]);

  const done = count >= segments.length;

  return (
    <div
      className="animate-hero-enter inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-2xl bg-gradient-to-r from-[#FFF9ED] via-white to-[#FFF9ED] border border-[#E98A08]/45 shadow-[0_6px_18px_-6px_rgba(233,138,8,0.28),0_2px_0_0_rgba(245,181,46,0.45)] backdrop-blur-xs"
      style={{ perspective: "700px" }}
    >
      <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#F5B52E] to-[#E98A08] text-white flex items-center justify-center shrink-0 shadow-xs">
        <Landmark className="w-3.5 h-3.5" />
      </span>
      <span
        className="text-sm sm:text-base font-extrabold tracking-wide text-[#142C4C] leading-snug"
        style={{
          textShadow:
            "0 1px 0 rgba(245,181,46,0.55), 0 2px 6px rgba(20,44,76,0.14)",
        }}
      >
        {segments.slice(0, count).join("")}
        {!done && (
          <span
            aria-hidden="true"
            className="inline-block w-[2.5px] h-[0.95em] bg-[#E98A08] ml-0.5 align-middle animate-pulse"
          />
        )}
      </span>
    </div>
  );
}
