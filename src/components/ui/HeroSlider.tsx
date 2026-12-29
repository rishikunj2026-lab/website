"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Users } from "lucide-react";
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
        className="group relative rounded-3xl overflow-hidden border border-amber-200/80 shadow-2xl bg-white"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Auto-Advancing Visual Viewport */}
        <div
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
          }}
          aria-label={`View ${caption}`}
          className="relative aspect-square w-full bg-[#0f294a] overflow-hidden cursor-pointer"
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
                {/* Ambient blurred backdrop so portrait/landscape posters fill the frame seamlessly */}
                {slide.fit === "contain" && (
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    aria-hidden="true"
                    className="object-cover scale-110 blur-2xl opacity-45"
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
                      : "object-contain p-2 drop-shadow-xl"
                  }
                />
              </div>
            );
          })}

          {/* Subtle bottom gradient for pill indicators */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/55 via-slate-950/20 to-transparent pointer-events-none"
          />

          {/* Minimal Hover-Only Arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#0f294a] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#0f294a] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Clean Floating Pill Dots */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/45 backdrop-blur-xs"
          >
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === active
                    ? "w-6 bg-amber-400"
                    : "w-1.5 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Clean Organization Identity Bar */}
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
