"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Droplets,
  HeartHandshake,
  Leaf,
  Users,
  MapPin,
  ShieldCheck,
  Target,
  Eye,
  GraduationCap,
  Sparkles,
  Phone,
  Mail,
  Stethoscope,
  Flame,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ContactForm } from "@/components/forms/ContactForm";
import { HeroSlider } from "@/components/ui/HeroSlider";
import { HeroTypewriter, TypewriterText } from "@/components/ui/HeroTypewriter";
import { RishikunjImage } from "@/components/ui/RishikunjImage";
import type { ActivityItem, GalleryItem } from "@/types";
import { ORG_CONFIG } from "@/lib/config";
import { formatDisplayDate } from "@/lib/date";

interface HomeClientProps {
  activities: ActivityItem[];
  gallery: GalleryItem[];
}

export function HomeClient({ activities, gallery }: HomeClientProps) {
  const { lang, t } = useLanguage();

  const focusIcons = [
    {
      key: "blood-donation",
      icon: Droplets,
      color: "text-red-600 bg-red-50 border-red-200/80",
      accent: "hover:border-red-300/80",
    },
    {
      key: "environmental-activities",
      icon: Leaf,
      color: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
      accent: "hover:border-emerald-300/80",
    },
    {
      key: "cleanliness-health",
      icon: Stethoscope,
      color: "text-sky-700 bg-sky-50 border-sky-200/80",
      accent: "hover:border-sky-300/80",
    },
    {
      key: "gau-seva",
      icon: HeartHandshake,
      color: "text-[#C65308] bg-amber-50 border-amber-200/80",
      accent: "hover:border-amber-300/80",
    },
    {
      key: "dharmik-vaidik-anusthan",
      icon: Flame,
      color: "text-orange-600 bg-orange-50 border-orange-200/80",
      accent: "hover:border-orange-300/80",
    },
    {
      key: "social-awareness",
      icon: Users,
      color: "text-[#142C4C] bg-slate-100 border-slate-200",
      accent: "hover:border-[#142C4C]/40",
    },
  ] as const;

  const previewActivities = activities.slice(0, 3);
  const previewGallery = gallery.slice(0, 4);

  return (
    <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-x-clip bg-[#FFF9ED]">
          {/* Subtle Temple Silhouette & Foliage Background */}
          <Image
            src="/images/hero-banner.jpg"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-cover object-left sm:object-center opacity-65"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,249,237,0.72),rgba(255,249,237,0.45)_65%,rgba(255,249,237,0.28))]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FFF9ED]/25 via-transparent to-[#FFF9ED]/55"
          />
          {/* Minimal Saffron Organic Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F5B52E]/10 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <HeroTypewriter
                    key={lang}
                    lang={lang}
                    subtitle={t.home.heroSubtitle}
                  />
                </div>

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

                {/* 4 Official Rishikunj Pillars: 2x2 Horizontal Editorial Cards */}
                <div className="animate-hero-enter-delay-2 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      icon: GraduationCap,
                      title: lang === "hi" ? "शिक्षा" : "Shiksha",
                      sub:
                        lang === "hi"
                          ? "शिक्षित समाज, सशक्त राष्ट्र"
                          : "Educated Society, Strong Nation",
                      iconBg: "bg-gradient-to-br from-[#F5B52E] to-[#E98A08] text-white",
                    },
                    {
                      icon: ShieldCheck,
                      title: lang === "hi" ? "सुरक्षा" : "Suraksha",
                      sub:
                        lang === "hi"
                          ? "सुरक्षित जीवन, सुखी समाज"
                          : "Safe Life, Happy Society",
                      iconBg: "bg-gradient-to-br from-[#1D3C66] to-[#142C4C] text-white",
                    },
                    {
                      icon: HeartHandshake,
                      title: lang === "hi" ? "सेवा" : "Seva",
                      sub:
                        lang === "hi"
                          ? "निःस्वार्थ सेवा, मानव कल्याण"
                          : "Selfless Service, Welfare",
                      iconBg: "bg-gradient-to-br from-emerald-600 to-teal-700 text-white",
                    },
                    {
                      icon: Sparkles,
                      title: lang === "hi" ? "संस्कार" : "Sanskar",
                      sub:
                        lang === "hi"
                          ? "भारतीय संस्कृति, श्रेष्ठ चरित्र"
                          : "Cultural Values & Character",
                      iconBg: "bg-gradient-to-br from-[#EA580C] to-[#C2410C] text-white",
                    },
                  ].map(({ icon: Icon, title, sub, iconBg }) => (
                    <div
                      key={title}
                      className="group flex items-center gap-3 rounded-2xl bg-white/90 hover:bg-white border border-[#142C4C]/10 hover:border-[#E98A08]/60 px-3.5 py-2.5 shadow-[0_6px_20px_-10px_rgba(20,44,76,0.14)] hover:shadow-[0_12px_26px_-10px_rgba(233,138,8,0.25)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105 ${iconBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-[15px] font-extrabold text-[#142C4C] group-hover:text-[#E98A08] transition-colors">
                          <TypewriterText
                            key={`card-title-${lang}-${title}`}
                            text={title}
                            lang={lang}
                            speedMs={55}
                          />
                        </div>
                        <p className="text-xs text-[#667085] leading-snug mt-0.5 truncate">
                          <TypewriterText
                            key={`card-sub-${lang}-${title}`}
                            text={sub}
                            lang={lang}
                            speedMs={30}
                          />
                        </p>
                      </div>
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
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9ED] border border-[#F5B52E]/45 text-sm font-extrabold text-[#C2410C]">
                <span className="w-2 h-2 rounded-full bg-[#E98A08]" />
                {t.home.aboutHeading}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-[#142C4C] leading-snug">
                {t.home.aboutTitle}
              </h2>
              <blockquote className="rounded-2xl bg-gradient-to-r from-[#FFF9ED] to-[#FFFDF8] border border-[#F5B52E]/35 border-l-4 border-l-[#E98A08] px-5 py-4 text-sm sm:text-base font-bold text-[#142C4C] leading-relaxed shadow-2xs">
                {t.home.aboutQuote}
              </blockquote>
              <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>{t.home.aboutDesc1}</p>
                <p>{t.home.aboutDesc2}</p>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#142C4C] hover:bg-[#1e3f6b] text-white text-sm font-bold shadow-xs transition-colors"
                >
                  <span>{t.common.learnMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-[#E98A08] p-6 shadow-xs hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/80 text-[#C65308] flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#142C4C] mb-1.5">
                      {t.home.missionTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t.home.missionText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-[#142C4C] p-6 shadow-xs hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-[#142C4C] flex items-center justify-center shrink-0">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#142C4C] mb-1.5">
                      {t.home.visionTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t.home.visionText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-[#142C4C] to-[#1C3D68] text-white p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-amber-300 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      {lang === "hi"
                        ? "शनिवार एवं रविवार • साप्ताहिक कक्षा"
                        : "Every Saturday & Sunday • Weekly Session"}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                      {lang === "hi"
                        ? "ऑनलाइन सनातनी कक्षा, वेद-उपनिषद एवं सत्संग"
                        : "Online Sanatan Classes, Vedas & Satsang"}
                    </div>
                  </div>
                </div>
                <Link
                  href="/volunteer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#E98A08] hover:bg-[#d17a05] text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
                >
                  <span>{lang === "hi" ? "जुड़ें" : "Join"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Focus Areas & Recent Activities */}
        <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9ED] border border-[#F5B52E]/45 text-sm sm:text-base font-extrabold text-[#C2410C] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#E98A08]" />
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

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12">
              {focusIcons.map(({ key, icon: Icon, color, accent }) => (
                <Link
                  key={key}
                  href={`/activities?category=${key}`}
                  className={`group relative flex items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF8] to-[#FFF9ED]/60 border border-[#F5B52E]/35 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${accent}`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#142C4C] leading-snug group-hover:text-[#C65308] transition-colors">
                        {t.categories[key]}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                        {t.categoryTaglines[key]}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E98A08]/70 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#E98A08]" />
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
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#0f294a]">
                        {t.categories[act.category]}
                      </span>
                      <span>{formatDisplayDate(act.date)}</span>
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
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-amber-300/30 text-amber-300 text-sm sm:text-base font-extrabold">
                  <Droplets className="w-4 h-4" />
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9ED] border border-[#F5B52E]/45 text-sm sm:text-base font-extrabold text-[#C2410C] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#E98A08]" />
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
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9ED] border border-[#F5B52E]/45 text-sm sm:text-base font-extrabold text-[#C2410C] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#E98A08]" />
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
                  <RishikunjImage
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
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9ED] border border-[#F5B52E]/45 text-sm sm:text-base font-extrabold text-[#C2410C]">
                    <span className="w-2 h-2 rounded-full bg-[#E98A08]" />
                    {t.nav.contact}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142C4C]">
                    {t.home.contactHeading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
                    {t.home.contactSubtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-[#FFF9ED] border border-[#F5B52E]/40 text-[#E98A08] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                        {t.contactPage.addressLabel}
                      </div>
                      <div className="text-slate-800 font-medium mt-0.5">
                        {ORG_CONFIG.location[lang]}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-slate-100 text-[#142C4C] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                        {t.contactPage.phoneLabel}
                      </div>
                      <a
                        href={ORG_CONFIG.contact.phoneHref}
                        className="text-[#142C4C] font-semibold hover:text-[#E98A08] transition-colors mt-0.5 inline-block"
                      >
                        {ORG_CONFIG.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-slate-100 text-[#142C4C] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                        {t.contactPage.emailLabel}
                      </div>
                      <a
                        href={ORG_CONFIG.contact.emailHref}
                        className="text-[#142C4C] font-semibold hover:text-[#E98A08] transition-colors mt-0.5 inline-block break-all"
                      >
                        {ORG_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-2.5 text-slate-500 text-xs">
                <ShieldCheck className="w-4 h-4 text-[#142C4C] shrink-0 mt-0.5" />
                <span>{t.common.verifiedNote}</span>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-center">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
  );
}
