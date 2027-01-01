"use client";

import React from "react";
import { CheckCircle2, HeartPulse } from "lucide-react";
import { BloodDonorForm } from "@/components/forms/BloodDonorForm";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function BloodDonationPage() {
  const { t } = useLanguage();

  return (
    <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1.5">
              {t.bloodPage.pageTitle}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
              {t.bloodPage.pageSubtitle}
            </p>
          </div>
        </section>

        <section className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h2 className="text-xl font-extrabold text-[#0f294a]">
                  {t.bloodPage.awarenessTitle}
                </h2>
                <ul className="space-y-3">
                  {t.bloodPage.awarenessPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50/70 rounded-2xl border border-amber-200 p-6 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#0f294a]">
                  <HeartPulse className="w-5 h-5 text-red-600" />
                  <h3>{t.bloodPage.eligibilityTitle}</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {t.bloodPage.eligibilityText}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-extrabold text-[#0f294a] mb-6">
                {t.bloodPage.formTitle}
              </h2>
              <BloodDonorForm />
            </div>
          </div>
        </section>
      </main>
  );
}
