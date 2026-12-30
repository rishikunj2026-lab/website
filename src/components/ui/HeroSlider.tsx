"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { RishikunjImage } from "@/components/ui/RishikunjImage";
import type { SupportedLanguage } from "@/lib/config";

interface SlideItem {
  src: string;
  titleHi: string;
  titleEn: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    src: "/images/slides/banner-1.jpg",
    titleHi: "हमारा संकल्प — शिक्षा, सुरक्षा, गोसेवा एवं संस्कृति",
    titleEn: "Our Resolve — Education, Protection, Gau Seva & Culture",
  },
  {
    src: "/images/slides/banner-2.jpg",
    titleHi: "प्रत्येक शनिवार व रविवार — शास्त्र की सनातन कक्षाएँ",
    titleEn: "Every Saturday & Sunday — Shastra Sanatan Classes",
  },
  {
    src: "/images/slides/banner-3.jpg",
    titleHi: "हमारे उद्देश्य एवं ऑनलाइन सनातनी कक्षा",
    titleEn: "Our Objectives & Weekend Sanatan Classes",
  },
  {
    src: "/images/slides/banner-4.jpg",
    titleHi: "सेवाश्री श्री ऋषिकुञ्ज शिक्षा एवं समाज सेवा समिति, संदला",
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
        className="relative w-full h-full max-w-full flex flex-col"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Main Premium Carousel Card — Stretches to Match Left Column Height */}
        <div className="relative z-10 flex-1 flex flex-col rounded-[22px] sm:rounded-[32px] overflow-visible border border-[#F5B52E]/55 shadow-[0_24px_60px_-15px_rgba(20,44,76,0.28)] bg-[#142C4C]">
          {/* Exact 16:9 Image Viewport Wrapper (Arrows stay centered on image across all screens) */}
          <div className="relative w-full aspect-video shrink-0">
            {/* Left / Right Circular Navigation Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous slide"
              className="absolute left-2 sm:left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E98A08] text-[#142C4C] hover:text-white border border-[#F5B52E]/50 shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next slide"
              className="absolute right-2 sm:right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E98A08] text-[#142C4C] hover:text-white border border-[#F5B52E]/50 shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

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
              className="group relative w-full h-full overflow-hidden rounded-t-[21px] sm:rounded-t-[31px] cursor-pointer bg-[#142C4C] touch-pan-y"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === active;
                const isAdjacent =
                  idx === (active + 1) % HERO_SLIDES.length ||
                  idx === (active - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
                if (!isActive && !isAdjacent) return null;
                return (
                  <div
                    key={slide.src}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out will-change-[opacity] ${
                      isActive
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <RishikunjImage
                      src={slide.src}
                      alt={lang === "hi" ? slide.titleHi : slide.titleEn}
                      fill
                      priority={idx === 0}
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain object-center"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Navy-to-Dark Information Bar */}
          <div className="flex-1 rounded-b-[21px] sm:rounded-b-[31px] bg-gradient-to-r from-[#0B1F38] via-[#142C4C] to-[#171A17] px-4 py-4 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-t border-[#F5B52E]/35">
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold text-[#FFE7A0] leading-snug tracking-tight">
                {fullName}
              </div>
              <div className="text-xs sm:text-sm text-slate-200/90 mt-1 font-medium">
                {location}
              </div>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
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
            <div className="relative h-[52vh] sm:h-[75vh] bg-[#171A17]">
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
