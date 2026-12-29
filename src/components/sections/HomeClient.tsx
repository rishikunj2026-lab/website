"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Droplets,
  HeartHandshake,
  Leaf,
  PawPrint,
  Sprout,
  Users,
  MapPin,
  ShieldCheck,
  Target,
  Eye,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/forms/ContactForm";
import type { ActivityItem, GalleryItem } from "@/types";
import { ORG_CONFIG } from "@/lib/config";

interface HomeClientProps {
  activities: ActivityItem[];
  gallery: GalleryItem[];
}

export function HomeClient({ activities, gallery }: HomeClientProps) {
  const { lang, t } = useLanguage();

  const focusIcons = [
    { key: "blood-donation", icon: Droplets, color: "text-red-600 bg-red-50" },
    { key: "social-awareness", icon: Users, color: "text-[#0f294a] bg-slate-100" },
    { key: "community-development", icon: HeartHandshake, color: "text-amber-700 bg-amber-50" },
    { key: "environmental-activities", icon: Leaf, color: "text-emerald-700 bg-emerald-50" },
    { key: "animal-welfare", icon: PawPrint, color: "text-orange-700 bg-orange-50" },
    { key: "rural-development", icon: Sprout, color: "text-teal-700 bg-teal-50" },
  ] as const;

  const previewActivities = activities.slice(0, 3);
  const previewGallery = gallery.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-white via-amber-50/25 to-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-semibold shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t.home.heroBadge}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0f294a] tracking-tight leading-[1.15]">
                  {t.home.heroTitle}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {t.home.heroSubtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                  <Link
                    href="/volunteer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f294a] hover:bg-[#1a3b66] text-white font-semibold shadow-sm transition-colors"
                  >
                    <span>{t.home.heroPrimaryCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/activities"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-amber-50 text-[#0f294a] border border-slate-300 hover:border-amber-300 font-semibold shadow-2xs transition-colors"
                  >
                    <span>{t.nav.activities}</span>
                    <ArrowRight className="w-4 h-4 text-amber-600" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-amber-200/80 shadow-xl bg-white">
                  <div className="relative aspect-square w-full bg-[#0f294a]">
                    <Image
                      src="/images/rishikunj-hero.jpg"
                      alt="Rishikunj — Formerly Rishidhara Seva Sansthan"
                      fill
                      priority
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 bg-white border-t border-amber-100">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      {t.brand.previousNameLabel}: {t.brand.previousName}
                    </div>
                    <div className="text-sm font-semibold text-[#0f294a] mt-1">
                      {ORG_CONFIG.location[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Rishikunj & Mission/Vision */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700">
                {t.home.aboutHeading}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a] leading-snug">
                {t.home.aboutTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.home.aboutDesc1}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {t.home.aboutDesc2}
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f294a] hover:text-amber-700 transition-colors"
                >
                  <span>{t.common.learnMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0f294a] mb-2">
                  {t.home.missionTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.home.missionText}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0f294a] flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0f294a] mb-2">
                  {t.home.visionTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.home.visionText}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Focus Areas & Recent Activities */}
        <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700 mb-1.5">
                  {t.nav.activities}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a]">
                  {t.home.activitiesHeading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  {t.home.activitiesSubtitle}
                </p>
              </div>
              <Link
                href="/activities"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f294a] hover:text-amber-700 shrink-0"
              >
                <span>{t.common.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {focusIcons.map(({ key, icon: Icon, color }) => (
                <Link
                  key={key}
                  href={`/activities?category=${key}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-[#0f294a]/30 hover:bg-white transition-all"
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-[#0f294a]">
                    {t.categories[key]}
                  </span>
                </Link>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {previewActivities.map((act) => (
                <Link
                  key={act._id}
                  href={`/activities/${act._id}`}
                  className="group rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-44 bg-slate-100 overflow-hidden">
                    <Image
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
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#0f294a]">
                        {t.categories[act.category]}
                      </span>
                      <span>{act.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0f294a] mb-2 line-clamp-2">
                      {lang === "hi" ? act.titleHi : act.titleEn}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-3 flex-1">
                      {lang === "hi" ? act.summaryHi : act.summaryEn}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Blood Donation Campaign Section */}
        <section className="py-16 sm:py-20 bg-[#0f294a] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>{t.home.bloodHeading}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  {t.home.bloodTitle}
                </h2>
                <p className="text-slate-300 leading-relaxed max-w-2xl">
                  {t.home.bloodText}
                </p>
                <div className="pt-2">
                  <Link
                    href="/blood-donation"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow-sm transition-colors"
                  >
                    <span>{t.home.bloodCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 p-3">
                  <Image
                    src="/images/blood-donation.svg"
                    alt="Voluntary blood donation awareness"
                    width={800}
                    height={500}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community Impact (Integrity-First, No Fabricated Metrics) */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700 mb-1.5">
              {t.home.impactHeading}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a]">
              {t.home.impactTitle}
            </h2>
            <p className="text-slate-600 mt-2">{t.home.impactSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.home.impactPillars.map((pillar, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs"
              >
                <div className="w-9 h-9 rounded-lg bg-[#0f294a] text-amber-300 flex items-center justify-center font-bold text-sm mb-4">
                  0{index + 1}
                </div>
                <h3 className="text-lg font-bold text-[#0f294a] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Photo Gallery Preview */}
        <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700 mb-1.5">
                  {t.nav.gallery}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a]">
                  {t.home.galleryHeading}
                </h2>
                <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                  {t.home.gallerySubtitle}
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f294a] hover:text-amber-700 shrink-0"
              >
                <span>{t.common.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {previewGallery.map((item) => (
                <Link
                  key={item._id}
                  href="/gallery"
                  className="group relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]"
                >
                  <Image
                    src={item.imageUrl}
                    alt={lang === "hi" ? item.titleHi : item.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-3">
                    <div className="text-xs font-semibold text-white truncate">
                      {lang === "hi" ? item.titleHi : item.titleEn}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Volunteer & Support Banner */}
        <section className="py-14 bg-amber-50/70 border-b border-amber-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a]">
              {t.home.volunteerBannerTitle}
            </h2>
            <p className="text-slate-700 max-w-2xl mx-auto">
              {t.home.volunteerBannerText}
            </p>
            <div className="pt-2">
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0f294a] hover:bg-[#1a3b66] text-white font-semibold shadow-sm transition-colors"
              >
                <span>{t.home.volunteerBannerCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700">
                {t.nav.contact}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f294a]">
                {t.home.contactHeading}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.home.contactSubtitle}
              </p>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 text-sm">
                <div className="flex items-start gap-2.5 text-slate-700">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{ORG_CONFIG.location[lang]}</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-500 text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#0f294a] shrink-0 mt-0.5" />
                  <span>{t.common.verifiedNote}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
