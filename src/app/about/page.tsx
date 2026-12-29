"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, History, Users, Scale } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ORG_CONFIG } from "@/lib/config";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-14 sm:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
              {t.brand.name} • {ORG_CONFIG.shortLocation[lang]}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
              {t.about.pageTitle}
            </h1>
            <p className="text-slate-300 max-w-2xl text-base sm:text-lg">
              {t.about.pageSubtitle}
            </p>
          </div>
        </section>

        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0f294a]">
                {t.about.introTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed">{t.about.introP1}</p>
              <p className="text-slate-600 leading-relaxed">{t.about.introP2}</p>

              <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="font-bold text-[#0f294a] mb-1.5">
                    {t.home.missionTitle}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.home.missionText}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80">
                  <h3 className="font-bold text-[#0f294a] mb-1.5">
                    {t.home.visionTitle}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.home.visionText}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-extrabold text-[#0f294a] mb-4">
                {t.about.purposeTitle}
              </h2>
              <ul className="space-y-3">
                {t.about.purposeItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#0f294a] mb-6">
              {t.about.valuesTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.about.values.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs"
                >
                  <div className="text-xs font-bold text-amber-700 mb-2">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#0f294a] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* History, Team & Transparency */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0f294a] flex items-center justify-center">
                <History className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0f294a]">
                {t.about.historyTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.historyText}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0f294a]">
                {t.about.teamTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.teamNote}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0f294a]">
                {t.about.legalTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.legalNote}
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{ORG_CONFIG.contact.registrationNote[lang]}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
