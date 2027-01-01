"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  FileCheck2,
  Landmark,
  HeartHandshake,
  GraduationCap,
  Trees,
  Droplets,
  Phone,
  Mail,
  Lock,
  CheckCircle2,
  Send,
  AlertCircle,
  Copy,
  Check,
  QrCode,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ORG_CONFIG } from "@/lib/config";

export default function DonatePage() {
  const { lang, t } = useLanguage();
  const d = t.donatePage;
  const bank = ORG_CONFIG.donation;

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const copyText = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    purpose: "",
    amount: "",
    panNote: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const causeIcons = [GraduationCap, HeartHandshake, Trees, Droplets];
  const causeColors = [
    "bg-amber-50 border-amber-200 text-[#C65308]",
    "bg-orange-50 border-orange-200 text-orange-700",
    "bg-emerald-50 border-emerald-200 text-emerald-700",
    "bg-red-50 border-red-200 text-red-600",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const selectedPurpose = form.purpose || d.purposeOptions[0];
    const formattedMessage = [
      `Donation / 80G Inquiry`,
      `Purpose: ${selectedPurpose}`,
      form.amount ? `Intended Amount: ${form.amount}` : null,
      form.panNote ? `80G Receipt / PAN Note: ${form.panNote}` : null,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          mobile: form.mobile,
          email: form.email,
          subject: `[Donate / 80G] ${selectedPurpose}`,
          message: formattedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          data?.error ||
            (lang === "hi"
              ? "अनुरोध भेजने में समस्या आई। कृपया पुनः प्रयास करें।"
              : "Could not submit your inquiry. Please try again.")
        );
        return;
      }
      setStatus("success");
      setForm({
        name: "",
        mobile: "",
        email: "",
        purpose: "",
        amount: "",
        panNote: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg(
        lang === "hi"
          ? "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।"
          : "Network error. Please try again."
      );
    }
  };

  return (
    <main className="flex-1 bg-slate-50">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#142C4C] via-[#1B3A63] to-[#0E2038] text-white py-6 sm:py-8 border-b-4 border-[#E98A08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E98A08]/15 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#E98A08]/20 border border-[#F5B52E]/45 text-xs font-extrabold text-amber-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F5B52E]" />
              {d.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-xs font-bold text-emerald-200">
              <FileCheck2 className="w-3.5 h-3.5" />
              {d.taxBadge}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight max-w-5xl">
            {d.pageTitle}
          </h1>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-5xl">
            {d.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Safe Contribution Channels + 80G Receipt / Inquiry Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official Bank Details & UPI QR */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-[#142C4C] mb-1.5">
                  {d.channelHeading}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {d.channelSubtitle}
                </p>
              </div>

              {bank.isPlaceholder && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs font-semibold text-[#9A4206]">
                  {d.placeholderBanner}
                </div>
              )}

              {/* UPI QR Code Card */}
              <div className="rounded-2xl bg-gradient-to-br from-[#FFFDF8] to-[#FFF9ED] border border-[#F5B52E]/45 p-5 flex flex-col sm:flex-row items-center gap-5">
                <div className="relative w-36 h-36 rounded-xl overflow-hidden bg-white border border-slate-200 p-2 shadow-2xs shrink-0">
                  <Image
                    src={bank.qrImage}
                    alt={d.qrHeading}
                    fill
                    className="object-contain p-1.5"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#142C4C] uppercase tracking-wider">
                    <QrCode className="w-4 h-4 text-[#E98A08]" />
                    <span>{d.qrHeading}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-[#142C4C]">
                      <span>{bank.upiId}</span>
                      <button
                        type="button"
                        onClick={() => copyText("upi", bank.upiId)}
                        className="inline-flex items-center gap-1 text-[#C65308] hover:text-[#E98A08]"
                      >
                        {copiedField === "upi" ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {d.qrNote}
                  </p>
                </div>
              </div>

              {/* Bank Transfer Details */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5 space-y-3 text-sm">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {d.accountNameLabel}
                  </div>
                  <div className="font-extrabold text-[#142C4C]">
                    {bank.accountName}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200/70">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {d.bankNameLabel}
                    </div>
                    <div className="font-semibold text-slate-800 text-xs sm:text-sm">
                      {bank.bankName}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {d.branchLabel}
                    </div>
                    <div className="font-semibold text-slate-800 text-xs sm:text-sm">
                      {bank.branch}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {d.accountNumberLabel}
                    </div>
                    <div className="font-mono font-bold text-[#142C4C]">
                      {bank.accountNumber}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("acc", bank.accountNumber)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#142C4C] hover:border-[#E98A08]"
                  >
                    {copiedField === "acc" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{d.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{d.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {d.ifscLabel}
                    </div>
                    <div className="font-mono font-bold text-[#142C4C]">
                      {bank.ifsc}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("ifsc", bank.ifsc)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#142C4C] hover:border-[#E98A08]"
                  >
                    {copiedField === "ifsc" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{d.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{d.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF9ED] border border-[#F5B52E]/50 p-5 text-xs sm:text-sm text-[#7C3A06] leading-relaxed flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#E98A08] shrink-0 mt-0.5" />
              <span>{d.antiFraudNote}</span>
            </div>
          </div>

          {/* Right: Donation / 80G Receipt Request Form + Official Verification Contact */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-extrabold text-[#142C4C] mb-1.5">
                {d.formTitle}
              </h2>
              <p className="text-sm text-slate-600 mb-6">{d.formSubtitle}</p>

              {status === "success" ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-extrabold text-emerald-900">
                    {d.successTitle}
                  </h3>
                  <p className="text-sm text-emerald-800 leading-relaxed">
                    {d.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-3 inline-flex items-center px-5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
                  >
                    {lang === "hi" ? "नया अनुरोध भेजें" : "Submit Another Inquiry"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {d.nameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {d.mobileLabel} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={(e) =>
                          setForm({ ...form, mobile: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {d.emailLabel}
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {d.purposeLabel}
                      </label>
                      <select
                        value={form.purpose || d.purposeOptions[0]}
                        onChange={(e) =>
                          setForm({ ...form, purpose: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                      >
                        {d.purposeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {d.amountLabel}
                      </label>
                      <input
                        type="text"
                        placeholder={lang === "hi" ? "जैसे ₹1,100 / ₹5,100" : "e.g. ₹1,100 / ₹5,100"}
                        value={form.amount}
                        onChange={(e) =>
                          setForm({ ...form, amount: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {d.panNoteLabel}
                      </label>
                      <input
                        type="text"
                        placeholder={d.panNotePlaceholder}
                        value={form.panNote}
                        onChange={(e) =>
                          setForm({ ...form, panNote: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {d.messageLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder={d.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E98A08] focus:border-transparent"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#E98A08] hover:bg-[#d17a05] disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {status === "submitting" ? t.common.submitting : d.submitCta}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Official Verification Contact & 80G Checklist */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-[#C65308] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">
                      {d.officialPhonesLabel}
                    </div>
                    <div className="flex flex-col gap-0.5 font-semibold text-[#142C4C]">
                      <a
                        href={ORG_CONFIG.contact.phoneHref}
                        className="hover:text-[#E98A08] transition-colors"
                      >
                        {ORG_CONFIG.contact.phone}
                      </a>
                      <a
                        href={ORG_CONFIG.contact.secondaryPhoneHref}
                        className="hover:text-[#E98A08] transition-colors"
                      >
                        {ORG_CONFIG.contact.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-[#142C4C] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">
                      {d.officialEmailLabel}
                    </div>
                    <a
                      href={ORG_CONFIG.contact.emailHref}
                      className="font-semibold text-[#142C4C] hover:text-[#E98A08] transition-colors break-all"
                    >
                      {ORG_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <ul className="space-y-2 pt-3 border-t border-slate-100">
                {d.safetyPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 12A / 80G / Transparency Highlights */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-[#E98A08] p-6 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 text-[#C65308] flex items-center justify-center mb-4">
              <Landmark className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#142C4C] mb-2">
              {d.cert12ATitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {d.cert12ADesc}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-emerald-600 p-6 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-4">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#142C4C] mb-2">
              {d.cert80GTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {d.cert80GDesc}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-[#142C4C] p-6 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-[#142C4C] flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#142C4C] mb-2">
              {d.safetyTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {d.safetyDesc}
            </p>
          </div>
        </div>

        {/* Where Your Support Goes */}
        <div>
          <div className="max-w-3xl mb-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142C4C] mb-2">
              {d.causesHeading}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {d.causesSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {d.causes.map((cause, idx) => {
              const Icon = causeIcons[idx] || HeartHandshake;
              const badgeColor = causeColors[idx] || causeColors[0];
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${badgeColor}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#142C4C] mb-2">
                    {cause.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cause.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
