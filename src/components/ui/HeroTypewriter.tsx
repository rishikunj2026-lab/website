"use client";

import React, { useEffect, useMemo, useState } from "react";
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

interface HeroTypewriterProps {
  lang: SupportedLanguage;
  subtitle: string;
}

export function HeroTypewriter({ lang, subtitle }: HeroTypewriterProps) {
  const titleConfig = useMemo(() => {
    if (lang === "hi") {
      return {
        before: "शिक्षित समाज, ",
        highlight: "संस्कारित पीढ़ी",
        after: " और समृद्ध राष्ट्र का निर्माण।",
        underlineWidth: "250",
      };
    }
    return {
      before: "Compassionate Service for ",
      highlight: "Stronger Communities",
      after: "",
      underlineWidth: "280",
    };
  }, [lang]);

  const titleSegments = useMemo(() => {
    const before = segmentGraphemes(titleConfig.before, lang);
    const highlight = segmentGraphemes(titleConfig.highlight, lang);
    const after = segmentGraphemes(titleConfig.after, lang);
    return {
      before,
      highlight,
      after,
      total: before.length + highlight.length + after.length,
    };
  }, [titleConfig, lang]);

  const subtitleSegments = useMemo(
    () => segmentGraphemes(subtitle, lang),
    [subtitle, lang]
  );

  const [titleCount, setTitleCount] = useState(0);
  const [subtitleCount, setSubtitleCount] = useState(0);

  useEffect(() => {
    const titleTimer = setInterval(() => {
      setTitleCount((prev) => {
        if (prev >= titleSegments.total) {
          clearInterval(titleTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 45);

    return () => clearInterval(titleTimer);
  }, [titleSegments.total]);

  useEffect(() => {
    if (titleCount < titleSegments.total) return;

    const subTimer = setInterval(() => {
      setSubtitleCount((prev) => {
        if (prev >= subtitleSegments.length) {
          clearInterval(subTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 16);

    return () => clearInterval(subTimer);
  }, [titleCount, titleSegments.total, subtitleSegments.length]);

  const beforeLen = titleSegments.before.length;
  const highlightLen = titleSegments.highlight.length;

  const visibleBefore = titleSegments.before.slice(0, titleCount).join("");
  const visibleHighlight =
    titleCount > beforeLen
      ? titleSegments.highlight.slice(0, titleCount - beforeLen).join("")
      : "";
  const visibleAfter =
    titleCount > beforeLen + highlightLen
      ? titleSegments.after
          .slice(0, titleCount - beforeLen - highlightLen)
          .join("")
      : "";

  const titleDone = titleCount >= titleSegments.total;
  const subtitleDone = subtitleCount >= subtitleSegments.length;
  const highlightDone = titleCount >= beforeLen + highlightLen;

  return (
    <>
      <h1 className="animate-hero-enter text-3xl sm:text-5xl font-extrabold text-[#142C4C] tracking-tight leading-[1.18] min-h-[4.5rem] sm:min-h-[6.2rem]">
        <span>{visibleBefore}</span>
        {visibleHighlight && (
          <span className="relative inline-block text-[#E98A08]">
            {visibleHighlight}
            {highlightDone && (
              <svg
                viewBox={`0 0 ${titleConfig.underlineWidth} 12`}
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 w-full h-3 text-[#F5B52E]"
              >
                <path
                  d={`M2 9C70 2 170 2 ${Number(titleConfig.underlineWidth) - 2} 8`}
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
        )}
        <span>{visibleAfter}</span>
        {!titleDone && (
          <span
            aria-hidden="true"
            className="inline-block w-[3px] h-[0.9em] bg-[#E98A08] ml-1 align-middle animate-pulse"
          />
        )}
      </h1>

      <p className="animate-hero-enter-delay-1 text-base sm:text-[17px] font-semibold text-[#0B1F38] leading-[1.65] max-w-xl min-h-[4.75rem] sm:min-h-[4.25rem] bg-white/85 backdrop-blur-sm border-l-4 border-[#E98A08] rounded-r-2xl px-4 py-3 shadow-[0_4px_16px_-6px_rgba(20,44,76,0.12)]">
        {subtitleSegments.slice(0, subtitleCount).join("")}
        {titleDone && !subtitleDone && (
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-[1em] bg-[#E98A08] ml-0.5 align-middle animate-pulse"
          />
        )}
      </p>
    </>
  );
}
