"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Calendar, MapPin, Info } from "lucide-react";
import { RishikunjImage } from "@/components/ui/RishikunjImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ACTIVITY_CATEGORIES, type ActivityCategory } from "@/lib/validation";
import { formatDisplayDate } from "@/lib/date";
import type { ActivityItem } from "@/types";

export function ActivitiesClient({
  activities,
}: {
  activities: ActivityItem[];
}) {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") || "all";
  const validInitial = ACTIVITY_CATEGORIES.includes(
    paramCategory as ActivityCategory
  )
    ? paramCategory
    : "all";
  const [selectedCategory, setSelectedCategory] = useState<string>(validInitial);

  const filtered =
    selectedCategory === "all"
      ? activities
      : activities.filter((a) => a.category === selectedCategory);

  const hasDemo = filtered.some((a) => a.isDemo);

  return (
    <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold mb-1.5">
                {t.activitiesPage.pageTitle}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
                {t.activitiesPage.pageSubtitle}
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

          {hasDemo && (
            <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{t.activitiesPage.demoNotice}</span>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-12 text-center text-slate-500">
              {t.activitiesPage.empty}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((act) => (
                <Link
                  key={act._id}
                  href={`/activities/${act._id}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <RishikunjImage
                      src={act.imageUrl || "/images/community.svg"}
                      alt={lang === "hi" ? act.titleHi : act.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {act.isDemo && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold">
                        {t.common.demoBadge}
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0f294a] font-semibold">
                        {t.categories[act.category]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDisplayDate(act.date)}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#0f294a] mb-2">
                      {lang === "hi" ? act.titleHi : act.titleEn}
                    </h2>
                    <p className="text-sm text-slate-600 line-clamp-3 flex-1">
                      {lang === "hi" ? act.summaryHi : act.summaryEn}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">
                        {lang === "hi" ? act.locationHi : act.locationEn}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
  );
}
