"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Calendar } from "lucide-react";
import { RishikunjImage } from "@/components/ui/RishikunjImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ACTIVITY_CATEGORIES } from "@/lib/validation";
import { formatDisplayDate } from "@/lib/date";
import type { GalleryItem } from "@/types";

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
      <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold mb-1.5">
                {t.galleryPage.pageTitle}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                {t.galleryPage.pageSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  selectedCategory === "all"
                    ? "bg-[#E98A08] text-white shadow-sm"
                    : "bg-white/10 border border-white/20 text-slate-100 hover:bg-white/20"
                }`}
              >
                {t.common.all}
              </button>
              {ACTIVITY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#E98A08] text-white shadow-sm"
                      : "bg-white/10 border border-white/20 text-slate-100 hover:bg-white/20"
                  }`}
                >
                  {t.categories[cat]}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-12 text-center text-slate-500">
              {t.galleryPage.empty}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => {
                const title = lang === "hi" ? item.titleHi : item.titleEn;
                const caption = lang === "hi" ? item.captionHi : item.captionEn;
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="text-left group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                      <RishikunjImage
                        src={item.imageUrl}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {item.isDemo && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold">
                          {t.common.demoBadge}
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-[#0f294a]">
                          {t.categories[item.category]}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDisplayDate(item.date)}
                        </span>
                      </div>
                      <h2 className="text-base font-bold text-[#0f294a]">
                        {title}
                      </h2>
                      {caption && (
                        <p className="text-xs text-slate-600 line-clamp-2">
                          {caption}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div className="font-bold text-[#0f294a] text-sm sm:text-base truncate">
                {lang === "hi" ? lightboxItem.titleHi : lightboxItem.titleEn}
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label={t.common.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-72 sm:h-96 bg-slate-100">
              <Image
                src={lightboxItem.imageUrl}
                alt={lang === "hi" ? lightboxItem.titleHi : lightboxItem.titleEn}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50 text-sm">
              <p className="text-slate-700">
                {lang === "hi"
                  ? lightboxItem.captionHi
                  : lightboxItem.captionEn}
              </p>
              <span className="text-xs text-slate-500 shrink-0">
                {formatDisplayDate(lightboxItem.date)}
              </span>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
