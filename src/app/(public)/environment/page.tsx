"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trees,
  Sparkles,
  Droplets,
  Sprout,
  Bird,
  CheckCircle2,
  ArrowRight,
  Leaf,
  Quote,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function EnvironmentPage() {
  const { t } = useLanguage();
  const env = t.environmentPage;

  const pillarThemes = [
    {
      icon: Trees,
      image: "/images/environment/tree-plantation.jpg",
      badge: "bg-emerald-50 border-emerald-200 text-emerald-700",
      border: "hover:border-emerald-300",
      dot: "text-emerald-600",
    },
    {
      icon: Sparkles,
      image: "/images/environment/swachhta-drive.jpg",
      badge: "bg-sky-50 border-sky-200 text-sky-700",
      border: "hover:border-sky-300",
      dot: "text-sky-600",
    },
    {
      icon: Droplets,
      image: "/images/environment/water-conservation.jpg",
      badge: "bg-cyan-50 border-cyan-200 text-cyan-700",
      border: "hover:border-cyan-300",
      dot: "text-cyan-600",
    },
    {
      icon: Sprout,
      image: "/images/environment/home-composting.jpg",
      badge: "bg-lime-50 border-lime-200 text-lime-700",
      border: "hover:border-lime-300",
      dot: "text-lime-700",
    },
    {
      icon: Bird,
      image: "/images/environment/pashu-pakshi-prakriti.jpg",
      badge: "bg-teal-50 border-teal-200 text-teal-700",
      border: "hover:border-teal-300",
      dot: "text-teal-600",
    },
    {
      icon: Leaf,
      image: "/images/environment/eco-festivals.jpg",
      badge: "bg-orange-50 border-orange-200 text-[#C65308]",
      border: "hover:border-orange-300",
      dot: "text-[#E98A08]",
    },
  ];

  return (
    <main className="flex-1 bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F3D2E] via-[#142C4C] to-[#0B1F38] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-400/15 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-xs font-bold text-emerald-200">
            <Trees className="w-3.5 h-3.5" />
            {env.badge}
          </span>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
            {env.pageTitle}
          </h1>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-5xl">
            {env.pageSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E98A08] hover:bg-[#d17a05] text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
            >
              <span>{env.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/activities?category=environmental-activities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>{env.secondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Inspiring Quotes & Green Slogans */}
        <div className="rounded-3xl bg-gradient-to-br from-[#FFFDF8] to-[#FFF8EA] border border-[#F5B52E]/45 p-6 sm:p-10">
          <div className="max-w-3xl mb-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142C4C] mb-2">
              {env.quotesHeading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {env.quotesSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {env.quotes.map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl bg-white border border-[#F5B52E]/35 p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <Quote className="w-6 h-6 text-[#E98A08] shrink-0" />
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[#C65308] text-xs font-bold">
                    {item.source}
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-extrabold text-[#142C4C] leading-snug mb-2">
                  {item.quote}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Practical Environmental Action Pillars */}
        <div>
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142C4C] mb-2">
              {env.pillarsHeading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {env.pillarsSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {env.pillars.map((pillar, idx) => {
              const theme = pillarThemes[idx] || pillarThemes[0];
              const Icon = theme.icon;
              return (
                <div
                  key={idx}
                  className={`group rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all ${theme.border}`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${theme.badge}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#142C4C]">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-emerald-700 mt-0.5">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="relative h-48 sm:h-52 w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
                    <Image
                      src={theme.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {pillar.desc}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {pillar.points.map((pt, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${theme.dot}`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Citizen Daily Action Checklist */}
        <div className="rounded-3xl bg-[#142C4C] text-white p-6 sm:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {env.pledgeTitle}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {env.pledgeSubtitle}
              </p>
              <div className="pt-2">
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E98A08] hover:bg-[#d17a05] text-white text-sm font-bold transition-colors"
                >
                  <span>{env.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {env.pledgeItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl bg-white/10 border border-white/15 p-4 text-sm text-slate-100 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
