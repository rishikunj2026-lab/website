"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { ActivityItem } from "@/types";

export function ActivityDetailClient({ activity }: { activity: ActivityItem }) {
  const { lang, t } = useLanguage();

  const title = lang === "hi" ? activity.titleHi : activity.titleEn;
  const location = lang === "hi" ? activity.locationHi : activity.locationEn;
  const description =
    lang === "hi" ? activity.descriptionHi : activity.descriptionEn;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/activities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f294a] hover:text-amber-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.common.backToActivities}</span>
          </Link>

          <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="relative h-64 sm:h-80 bg-slate-100">
              <Image
                src={activity.imageUrl || "/images/community.svg"}
                alt={title}
                fill
                className="object-cover"
              />
              {activity.isDemo && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-600 text-white text-xs font-bold">
                  {t.common.demoBadge}
                </span>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0f294a] font-bold">
                  {t.categories[activity.category]}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  {activity.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  {location}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a]">
                {title}
              </h1>

              <p className="text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {description}
              </p>

              {activity.images && activity.images.length > 1 && (
                <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-4">
                  {activity.images.slice(1).map((src, idx) => (
                    <div
                      key={idx}
                      className="relative h-56 rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
                    >
                      <Image
                        src={src}
                        alt={`${title} - ${idx + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
