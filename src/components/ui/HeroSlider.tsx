"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Landmark } from "lucide-react";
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
  const [hovered, setHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (hovered || lightboxOpen) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [hovered, lightboxOpen, next]);

  const current = HERO_SLIDES[active];
  const caption = lang === "hi" ? current.titleHi : current.titleEn;

  return (
    <>
      <div
        className="relative py-3 px-2"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Decorative Navy & Saffron Layered Backdrop Shapes */}
        <div
          aria-hidden="true"
          className="absolute -inset-1 rounded-[2rem] bg-[#0f294a] -rotate-2 translate-x-2 -translate-y-1 opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-1 rounded-[2rem] bg-amber-500 rotate-2 -translate-x-1 translate-y-1 opacity-90"
        />

        {/* Main Full-Bleed Carousel Card */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#0f294a] border border-white/40">
          {/* Image Stage */}
          <div
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
            }}
            aria-label={`View ${caption}`}
            className="relative w-full aspect-[4/3] sm:aspect-[5/4] overflow-hidden cursor-pointer"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    isActive
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.03] pointer-events-none"
                  }`}
                >
                  {slide.fit === "contain" && (
                    <Image
                      src={slide.src}
                      alt=""
                      fill
                      aria-hidden="true"
                      className="object-cover scale-110 blur-2xl opacity-50"
                    />
                  )}
                  <Image
                    src={slide.src}
                    alt={lang === "hi" ? slide.titleHi : slide.titleEn}
                    fill
                    priority={idx === 0}
                    className={
                      slide.fit === "cover"
                        ? "object-cover"
                        : "object-contain p-2 pb-16"
                    }
                  />
                </div>
              );
            })}

            {/* Circular White Left / Right Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous slide"
              className="absolute left-3 top-[44%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#0f294a] shadow-lg flex items-center justify-center transition-transform hover:scale-105"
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
              className="absolute right-3 top-[44%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#0f294a] shadow-lg flex items-center justify-center transition-transform hover:scale-105"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Integrated Dark Bottom Overlay Bar + Pill Dots */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-slate-950/95 via-slate-950/85 to-slate-950/60 backdrop-blur-[2px] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
                  <Landmark className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {fullName}
                  </div>
                  <div className="text-[11px] text-slate-300 truncate">
                    {location}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === active
                        ? "w-6 bg-amber-500"
                        : "w-2 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Zoom Lightbox */}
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
            <div className="relative h-[75vh] bg-slate-900">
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
