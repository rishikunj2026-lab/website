"use client";

import React from "react";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function VolunteerPage() {
  const { t } = useLanguage();

  return (
    <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1.5">
              {t.volunteerPage.pageTitle}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
              {t.volunteerPage.pageSubtitle}
            </p>
          </div>
        </section>

        <section className="py-8 sm:py-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#0f294a] mb-6">
              {t.volunteerPage.formTitle}
            </h2>
            <VolunteerForm />
          </div>
        </section>
      </main>
  );
}
