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
        className="relative"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Outer Left / Right Navigation Buttons (Outside the Card) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-2 sm:-left-5 top-[38%] -translate-y-1/2 z-20 w-9 h-9 rounded-lg border border-slate-200 bg-white/95 hover:bg-white text-[#0f294a] shadow-md flex items-center justify-center transition-transform hover:scale-105"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-2 sm:-right-5 top-[38%] -translate-y-1/2 z-20 w-9 h-9 rounded-lg border border-slate-200 bg-white/95 hover:bg-white text-[#0f294a] shadow-md flex items-center justify-center transition-transform hover:scale-105"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Full-Width Card Container */}
        <div className="rounded-3xl border border-amber-200/80 shadow-2xl bg-white overflow-hidden">
          {/* Full-Width Main Image Stage */}
          <div
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
            }}
            aria-label={`View ${caption}`}
            className="relative w-full aspect-[4/3] bg-[#0f294a] overflow-hidden cursor-pointer"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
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
                        : "object-contain p-1.5"
                    }
                  />
                </div>
              );
            })}
          </div>

          {/* Centered Thumbnail Row */}
          <div className="px-4 py-3 flex items-center justify-center gap-2 bg-white">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Select slide ${idx + 1}`}
                  className={`relative w-14 h-10 sm:w-16 sm:h-11 rounded-md overflow-hidden transition-all ${
                    isActive
                      ? "ring-2 ring-[#0f294a] ring-offset-2 opacity-100"
                      : "opacity-55 hover:opacity-90 border border-slate-200"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              );
            })}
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
