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
  Heart,
  GraduationCap,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/forms/ContactForm";
import { HeroSlider } from "@/components/ui/HeroSlider";
import { HeroTypewriter } from "@/components/ui/HeroTypewriter";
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
        <section className="relative overflow-x-clip bg-[#FFF9ED] border-b border-[#F5B52E]/25">
          {/* Subtle Temple Silhouette & Foliage Background */}
          <Image
            src="/images/hero-banner.jpg"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-cover object-left sm:object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,249,237,0.55),rgba(255,249,237,0.92)_55%,rgba(255,255,255,0.72))]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FFF9ED]/45 via-transparent to-[#FFF9ED]/75"
          />
          {/* Minimal Saffron Organic Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F5B52E]/10 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="animate-hero-enter inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#E98A08]/40 text-[#142C4C] text-xs font-semibold shadow-[0_2px_10px_-3px_rgba(233,138,8,0.18)] backdrop-blur-xs">
                  <MapPin className="w-3.5 h-3.5 text-[#E98A08] shrink-0" />
                  <span>{t.home.heroBadge}</span>
                </div>

                <HeroTypewriter
                  key={lang}
                  lang={lang}
                  subtitle={t.home.heroSubtitle}
                />

                <div className="animate-hero-enter-delay-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                  <Link
                    href="/volunteer"
                    className="group inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-[#142C4C] hover:bg-[#0B1F38] text-white text-sm font-semibold shadow-[0_10px_24px_-8px_rgba(20,44,76,0.45)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>{t.home.heroPrimaryCta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/activities"
                    className="group inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-white/95 hover:bg-[#FFF9ED] text-[#142C4C] border border-[#142C4C]/20 hover:border-[#E98A08] text-sm font-semibold shadow-xs transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>{t.nav.activities}</span>
                    <ArrowRight className="w-4 h-4 text-[#E98A08] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {/* 4 Official Rishikunj Feature Cards */}
                <div className="animate-hero-enter-delay-2 pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    {
                      num: "01",
                      icon: GraduationCap,
                      title: lang === "hi" ? "शिक्षा" : "Education",
                      sub:
                        lang === "hi"
                          ? "शिक्षित समाज, सशक्त राष्ट्र"
                          : "Educated Society, Strong Nation",
                      cardBg: "bg-[#FFF5F5]/90 border-rose-200/80 hover:border-rose-300",
                      iconBox: "bg-rose-100/90 text-rose-700",
                      titleColor: "text-[#142C4C]",
                    },
                    {
                      num: "02",
                      icon: ShieldCheck,
                      title: lang === "hi" ? "सुरक्षा" : "Protection",
                      sub:
                        lang === "hi"
                          ? "सुरक्षित जीवन, सुखी समाज"
                          : "Safe Life, Happy Society",
                      cardBg: "bg-[#F2F6FC]/90 border-[#142C4C]/15 hover:border-[#142C4C]/35",
                      iconBox: "bg-[#142C4C]/10 text-[#142C4C]",
                      titleColor: "text-[#142C4C]",
                    },
                    {
                      num: "03",
                      icon: Sprout,
                      title:
                        lang === "hi" ? "पर्यावरण संरक्षण" : "Environment",
                      sub:
                        lang === "hi"
                          ? "हरियाली बढ़ाएं, जीवन बचाएं"
                          : "Grow Greenery, Save Lives",
                      cardBg: "bg-[#F2FAF5]/90 border-emerald-200/80 hover:border-emerald-300",
                      iconBox: "bg-emerald-100/90 text-emerald-700",
                      titleColor: "text-[#142C4C]",
                    },
                    {
                      num: "04",
                      icon: Heart,
                      title: lang === "hi" ? "गौ सेवा" : "Gau Seva",
                      sub:
                        lang === "hi"
                          ? "गौ रक्षा, संस्कृति रक्षा संकल्प"
                          : "Cow & Culture Protection",
                      cardBg: "bg-[#FFF9ED]/95 border-[#F5B52E]/50 hover:border-[#E98A08]",
                      iconBox: "bg-[#F5B52E]/25 text-[#E98A08]",
                      titleColor: "text-[#142C4C]",
                    },
                  ].map(({ num, icon: Icon, title, sub, cardBg, iconBox, titleColor }) => (
                    <div
                      key={num}
                      className={`h-full rounded-2xl border p-3.5 shadow-[0_6px_18px_-8px_rgba(20,44,76,0.12)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_-10px_rgba(20,44,76,0.2)] flex flex-col ${cardBg}`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${iconBox}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold tracking-wider text-[#667085]">
                          {num}
                        </span>
                      </div>
                      <div className={`text-xs sm:text-sm font-extrabold leading-snug ${titleColor}`}>
                        {title}
                      </div>
                      <p className="text-[11px] text-[#667085] leading-relaxed mt-1">
                        {sub}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroSlider
                  lang={lang}
                  fullName={t.brand.fullName}
                  location={ORG_CONFIG.location[lang]}
                />
              </div>
            </div>
          </div>

          {/* Bottom Decorative Wave Divider */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 pointer-events-none leading-none"
          >
            <svg
              viewBox="0 0 1440 70"
              fill="none"
              preserveAspectRatio="none"
              className="w-full h-10 sm:h-14"
            >
              <path
                d="M0 32C260 72 560 4 920 36C1160 56 1320 42 1440 24V70H0V32Z"
                fill="#E98A08"
                fillOpacity="0.88"
              />
              <path
                d="M0 44C300 76 620 14 980 44C1200 62 1350 48 1440 34V70H0V44Z"
                fill="#142C4C"
              />
              <path
                d="M0 58C360 72 720 38 1080 56C1260 65 1370 60 1440 52V70H0V58Z"
                fill="#F8FAFC"
              />
            </svg>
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
