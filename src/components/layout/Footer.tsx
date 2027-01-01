"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ORG_CONFIG } from "@/lib/config";
import { RishikunjAnimatedLogo } from "@/components/ui/RishikunjAnimatedLogo";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-[#091b33] text-slate-300 pt-14 pb-8 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          <div className="lg:col-span-2 space-y-3.5">
            <div className="flex flex-col items-start gap-1.5">
              <Link href="/" className="group inline-block">
                <RishikunjAnimatedLogo className="h-14 w-auto" />
              </Link>
              <div className="text-xs sm:text-sm text-amber-400 font-semibold">
                {t.brand.fullName}
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {t.footer.description}
            </p>
            <div className="inline-flex items-start gap-2 text-xs text-slate-400 bg-slate-900/70 border border-slate-800 rounded-lg px-3 py-2 max-w-md">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{t.footer.transparencyNote}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/activities"
                  className="hover:text-white transition-colors"
                >
                  {t.nav.activities}
                </Link>
              </li>
              <li>
                <Link
                  href="/blood-donation"
                  className="hover:text-white transition-colors"
                >
                  {t.nav.bloodDonation}
                </Link>
              </li>
              <li>
                <Link
                  href="/environment"
                  className="hover:text-white transition-colors"
                >
                  {t.nav.environment}
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-white transition-colors"
                >
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link
                  href="/volunteer"
                  className="hover:text-white transition-colors"
                >
                  {t.nav.volunteer}
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="hover:text-white transition-colors"
                >
                  {t.nav.donate}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-amber-300 transition-colors"
                >
                  {t.nav.admin}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t.footer.contactDetails}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{ORG_CONFIG.location[lang]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a
                    href={ORG_CONFIG.contact.phoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {ORG_CONFIG.contact.phone}
                  </a>
                  <a
                    href={ORG_CONFIG.contact.secondaryPhoneHref}
                    className="hover:text-white transition-colors"
                  >
                    {ORG_CONFIG.contact.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <a
                  href={ORG_CONFIG.contact.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {ORG_CONFIG.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
          <div>{ORG_CONFIG.shortLocation[lang]}</div>
        </div>
      </div>
    </footer>
  );
}
