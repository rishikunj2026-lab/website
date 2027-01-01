"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  CalendarClock,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Droplets,
  Leaf,
  Stethoscope,
  Flame,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function AboutPage() {
  const { t } = useLanguage();
  const pillarIcons = [BookOpen, CalendarClock, GraduationCap];
  const initiativeIcons = [
    { icon: Droplets, badge: "bg-red-50 border-red-200 text-red-600" },
    { icon: Leaf, badge: "bg-emerald-50 border-emerald-200 text-emerald-700" },
    { icon: Stethoscope, badge: "bg-sky-50 border-sky-200 text-sky-700" },
    { icon: HeartHandshake, badge: "bg-amber-50 border-amber-200 text-[#C65308]" },
    { icon: Flame, badge: "bg-orange-50 border-orange-200 text-orange-600" },
  ];
  const fourPillarStyles = [
    {
      icon: GraduationCap,
      badge: "bg-amber-50 border-amber-200 text-[#C65308]",
      cardBorder: "hover:border-amber-300",
      dot: "text-[#E98A08]",
    },
    {
      icon: ShieldCheck,
      badge: "bg-slate-100 border-slate-200 text-[#142C4C]",
      cardBorder: "hover:border-[#142C4C]/40",
      dot: "text-[#142C4C]",
    },
    {
      icon: HeartHandshake,
      badge: "bg-emerald-50 border-emerald-200 text-emerald-700",
      cardBorder: "hover:border-emerald-300",
      dot: "text-emerald-600",
    },
    {
      icon: Sparkles,
      badge: "bg-orange-50 border-orange-200 text-orange-700",
      cardBorder: "hover:border-orange-300",
      dot: "text-orange-600",
    },
  ];

  return (
    <main className="flex-1 bg-slate-50">
      {/* Page Header & Core Goal */}
      <section className="bg-[#142C4C] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-white leading-snug">
            {t.about.goalQuote}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-amber-300">
            — {t.brand.fullName}
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Intro & Purpose Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#142C4C]">
                {t.about.introTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.about.introP1}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {t.about.introP2}
              </p>
              <p className="text-slate-700 font-medium leading-relaxed">
                {t.about.introP3}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-[#142C4C] mb-1.5">
                  {t.home.missionTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.home.missionText}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FFF9ED] border border-[#F5B52E]/50">
                <h3 className="font-bold text-[#142C4C] mb-1.5">
                  {t.home.visionTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.home.visionText}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#142C4C] mb-5">
              {t.about.purposeTitle}
            </h2>
            <ul className="space-y-3.5">
              {t.about.purposeItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E98A08] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Three Educational & Cultural Pillars */}
        <div>
          <h2 className="text-2xl font-extrabold text-[#142C4C] mb-6">
            {t.about.pillarsTitle}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {t.about.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || BookOpen;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs hover:border-[#E98A08]/60 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FFF9ED] border border-[#F5B52E]/50 text-[#E98A08] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#142C4C] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Shiksha, Suraksha, Seva, Sanskar */}
        <div>
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142C4C] mb-2">
              {t.about.fourPillarsTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.about.fourPillarsSubtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.about.fourPillars.map((item, idx) => {
              const style = fourPillarStyles[idx] || fourPillarStyles[0];
              const Icon = style.icon;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs transition-colors ${style.cardBorder}`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${style.badge}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#142C4C]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#C65308] mt-0.5">
                        {item.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-slate-100">
                    {item.topics.map((topic, tIdx) => (
                      <li
                        key={tIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${style.dot}`}
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Service Initiatives (What We Do) */}
        <div>
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142C4C] mb-2">
              {t.about.valuesTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.about.valuesSubtitle}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.about.values.map((val, idx) => {
              const style = initiativeIcons[idx] || initiativeIcons[0];
              const Icon = style.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between hover:border-[#E98A08]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center ${style.badge}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-[#E98A08]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#142C4C] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                  <Link
                    href={`/activities?category=${val.category}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C65308] hover:text-[#142C4C] mt-4 pt-3 border-t border-slate-100 transition-colors"
                  >
                    <span>{t.categories[val.category as keyof typeof t.categories]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

      </section>
    </main>
  );
}
