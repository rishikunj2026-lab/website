"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function VolunteerPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
              {t.volunteerPage.pageTitle}
            </h1>
            <p className="text-slate-300 max-w-2xl">
              {t.volunteerPage.pageSubtitle}
            </p>
          </div>
        </section>

        <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#0f294a] mb-6">
              {t.volunteerPage.formTitle}
            </h2>
            <VolunteerForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
