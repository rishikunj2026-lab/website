"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Maximize2,
  X,
  Users,
} from "lucide-react";
import type { SupportedLanguage } from "@/lib/config";

interface SlideItem {
  src: string;
  titleHi: string;
  titleEn: string;
  fit: "cover" | "contain";
}

const HERO_SLIDES: SlideItem[] = [
  {
    src: "/images/rishikunj-hero.jpg",
    titleHi: "ऋषिकुञ्ज — शिक्षा • सुरक्षा • सेवा • संस्कार",
    titleEn: "Rishikunj — Education • Protection • Service • Values",
    fit: "cover",
  },
  {
    src: "/images/slides/slide-1.jpg",
    titleHi: "हमारे उद्देश्य एवं ऑनलाइन सनातनी कक्षा",
    titleEn: "Our Objectives & Weekend Sanatan Classes",
    fit: "contain",
  },
  {
    src: "/images/slides/slide-2.jpg",
    titleHi: "हमारा संकल्प — शिक्षा, सुरक्षा, गोसेवा, पर्यावरण",
    titleEn: "Our Resolve — Education, Protection, Cow Care & Environment",
    fit: "contain",
  },
  {
    src: "/images/slides/slide-3.jpg",
    titleHi: "प्रत्येक शनिवार व रविवार — शास्त्र की सनातन कक्षाएँ",
    titleEn: "Every Saturday & Sunday — Shastra Sanatan Classes",
    fit: "contain",
  },
  {
    src: "/images/slides/slide-4.jpg",
    titleHi: "सेवाश्री श्री ऋषिकुंज शिक्षा एवं समाज सेवा समिति, संदला",
    titleEn: "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla",
    fit: "contain",
  },
];

export function HeroSlider({
  lang,
  fullName,
  location,
}: {
  lang: SupportedLanguage;
  fullName: string;
  location: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused || lightboxOpen) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, lightboxOpen, next]);

  const current = HERO_SLIDES[active];
  const caption = lang === "hi" ? current.titleHi : current.titleEn;

  return (
    <>
      <div
        className="relative rounded-3xl overflow-hidden border border-amber-200/90 shadow-2xl bg-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Top Progress Bar */}
        <div className="grid grid-cols-5 gap-1 p-2 bg-[#0f294a]">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="h-1.5 rounded-full overflow-hidden bg-white/20"
            >
              <span
                className={`block h-full rounded-full transition-all duration-300 ${
                  idx === active
                    ? "w-full bg-amber-400"
                    : idx < active
                    ? "w-full bg-amber-600/70"
                    : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Main Slide Viewport */}
        <div className="relative aspect-[4/3] sm:aspect-square w-full bg-[#faf6ec] overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                idx === active
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105 pointer-events-none"
              }`}
            >
              <Image
                src={slide.src}
                alt={lang === "hi" ? slide.titleHi : slide.titleEn}
                fill
                priority={idx === 0}
                className={
                  slide.fit === "cover" ? "object-cover" : "object-contain p-1.5"
                }
              />
            </div>
          ))}

          {/* Top-right Controls (Counter, Pause, Expand) */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-xs text-white text-[11px] font-semibold">
              {active + 1} / {HERO_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="p-1.5 rounded-full bg-slate-950/65 hover:bg-slate-950/85 backdrop-blur-xs text-white transition-colors"
            >
              {paused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand image"
              className="p-1.5 rounded-full bg-slate-950/65 hover:bg-slate-950/85 backdrop-blur-xs text-white transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Left / Right Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#0f294a] shadow-md flex items-center justify-center transition-transform hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#0f294a] shadow-md flex items-center justify-center transition-transform hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="px-3 py-2.5 bg-slate-50 border-t border-amber-100 flex items-center gap-2 overflow-x-auto">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActive(idx)}
              className={`relative w-14 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                idx === active
                  ? "border-amber-600 ring-2 ring-amber-200 scale-105"
                  : "border-slate-200 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={slide.src}
                alt={`Slide ${idx + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
          <div className="ml-auto hidden sm:block text-[11px] font-medium text-slate-500 truncate max-w-[180px]">
            {caption}
          </div>
        </div>

        {/* Organization Identity Footer Bar */}
        <div className="p-4 sm:p-5 bg-white border-t border-amber-100 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-[#0f294a] leading-snug">
              {fullName}
            </div>
            <div className="text-xs text-slate-600 mt-0.5">{location}</div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200">
              <span className="text-sm font-bold text-[#0f294a] truncate">
                {caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-[70vh] bg-slate-900">
              <Image
                src={current.src}
                alt={caption}
                fill
                className="object-contain p-2"
              />
              <button
                type="button"
                onClick={prev}
                aria-label="Previous"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#0f294a] shadow-lg flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#0f294a] shadow-lg flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
