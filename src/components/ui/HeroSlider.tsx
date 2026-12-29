"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Landmark } from "lucide-react";
import type { SupportedLanguage } from "@/lib/config";

interface SlideItem {
  src: string;
  titleHi: string;
  titleEn: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    src: "/images/rishikunj-hero.jpg",
    titleHi: "ऋषिकुञ्ज — शिक्षा • सुरक्षा • सेवा • संस्कार",
    titleEn: "Rishikunj — Education • Protection • Service • Values",
  },
  {
    src: "/images/slides/slide-1.jpg",
    titleHi: "हमारे उद्देश्य एवं ऑनलाइन सनातनी कक्षा",
    titleEn: "Our Objectives & Weekend Sanatan Classes",
  },
  {
    src: "/images/slides/slide-2.jpg",
    titleHi: "हमारा संकल्प — शिक्षा, सुरक्षा, गोसेवा, पर्यावरण",
    titleEn: "Our Resolve — Education, Protection, Cow Care & Environment",
  },
  {
    src: "/images/slides/slide-3.jpg",
    titleHi: "प्रत्येक शनिवार व रविवार — शास्त्र की सनातन कक्षाएँ",
    titleEn: "Every Saturday & Sunday — Shastra Sanatan Classes",
  },
  {
    src: "/images/slides/slide-4.jpg",
    titleHi: "सेवाश्री श्री ऋषिकुंज शिक्षा एवं समाज सेवा समिति, संदला",
    titleEn: "Sevashri Shri Rishikunj Shiksha Evam Samaj Seva Samiti, Sandla",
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
  const [hovered, setHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (hovered || lightboxOpen) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [hovered, lightboxOpen, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  };

  const current = HERO_SLIDES[active];
  const caption = lang === "hi" ? current.titleHi : current.titleEn;

  return (
    <>
      <div
        className="relative w-full max-w-full"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Layered Organic Decorative Curves Behind Carousel */}
        <svg
          viewBox="0 0 600 440"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 sm:-inset-7 w-[calc(100%+2rem)] sm:w-[calc(100%+3.5rem)] h-[calc(100%+2rem)] sm:h-[calc(100%+3.5rem)] -z-0"
        >
          {/* Soft Cream Organic Aura */}
          <path
            d="M72 48C175 -12 420 -8 525 56C602 103 605 268 548 358C488 452 178 446 66 382C-22 332 -16 99 72 48Z"
            fill="#FFF9ED"
            fillOpacity="0.85"
          />
          {/* Deep Navy Organic Curve (Top-Right Accent) */}
          <path
            d="M320 14C448 -6 568 42 586 154C602 252 562 356 474 398C524 316 534 156 452 78C406 34 360 22 320 14Z"
            fill="#142C4C"
            fillOpacity="0.92"
          />
          {/* Warm Saffron & Golden Organic Ribbon */}
          <path
            d="M210 26C338 -2 486 30 524 140C558 238 518 378 398 418C290 454 128 420 68 354C166 398 364 402 442 322C504 258 494 128 414 66C358 22 276 22 210 26Z"
            fill="#E98A08"
            fillOpacity="0.88"
          />
          <path
            d="M44 128C22 204 34 328 118 390C68 320 60 208 86 122C102 68 156 38 220 26C136 28 66 64 44 128Z"
            fill="#F5B52E"
            fillOpacity="0.45"
          />
        </svg>

        {/* Main Premium Carousel Card */}
        <div className="relative z-10 rounded-[32px] overflow-hidden border border-[#F5B52E]/55 shadow-[0_24px_60px_-15px_rgba(20,44,76,0.28)] bg-[#142C4C]">
          {/* Upper Landscape 16:9 Image Viewport */}
          <div
            onClick={() => setLightboxOpen(true)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
            }}
            aria-label={`View ${caption}`}
            className="group relative w-full aspect-video overflow-hidden cursor-pointer bg-[#142C4C]"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.04] pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={lang === "hi" ? slide.titleHi : slide.titleEn}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              );
            })}

            {/* Left / Right Circular Navigation Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous slide"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E98A08] text-[#142C4C] hover:text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next slide"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E98A08] text-[#142C4C] hover:text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Navy-to-Dark Information Bar */}
          <div className="bg-gradient-to-r from-[#142C4C] via-[#132238] to-[#171A17] px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-[#F5B52E] flex items-center justify-center shrink-0">
                <Landmark className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white leading-snug truncate">
                  {fullName}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 truncate mt-0.5">
                  {location}
                </div>
              </div>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-1.5 shrink-0">
              {HERO_SLIDES.map((_, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-[#E98A08]"
                        : "w-2 bg-white/40 hover:bg-white/75"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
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
              <span className="text-sm font-bold text-[#142C4C] truncate">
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
            <div className="relative h-[75vh] bg-[#171A17]">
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
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#E98A08] text-[#142C4C] hover:text-white shadow-lg flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#E98A08] text-[#142C4C] hover:text-white shadow-lg flex items-center justify-center transition-colors"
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
