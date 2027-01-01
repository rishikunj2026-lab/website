"use client";

import React from "react";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ORG_CONFIG } from "@/lib/config";

export default function ContactPage() {
  const { lang, t } = useLanguage();

  return (
    <main className="flex-1">
        <section className="bg-[#0f294a] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold mb-1.5">
              {t.contactPage.pageTitle}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl">
              {t.contactPage.pageSubtitle}
            </p>
          </div>
        </section>

        <section className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
              <h2 className="text-xl font-extrabold text-[#0f294a]">
                {t.contactPage.infoTitle}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0f294a]">
                      {t.contactPage.addressLabel}
                    </div>
                    <div className="text-slate-600">
                      {ORG_CONFIG.location[lang]}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0f294a]">
                      {t.contactPage.phoneLabel}
                    </div>
                    <a
                      href={ORG_CONFIG.contact.phoneHref}
                      className="text-slate-600 hover:text-[#0f294a] transition-colors"
                    >
                      {ORG_CONFIG.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0f294a]">
                      {t.contactPage.emailLabel}
                    </div>
                    <a
                      href={ORG_CONFIG.contact.emailHref}
                      className="text-slate-600 hover:text-[#0f294a] transition-colors break-all"
                    >
                      {ORG_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#0f294a] shrink-0 mt-0.5" />
                <span>{t.common.verifiedNote}</span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-extrabold text-[#0f294a] mb-6">
                {t.contactPage.formTitle}
              </h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
  );
}
