"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Droplets, Lock } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/validation";

export function BloodDonorForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<{
    name: string;
    bloodGroup: BloodGroup;
    mobile: string;
    location: string;
    consent: boolean;
  }>({
    name: "",
    bloodGroup: "O+",
    mobile: "",
    location: "",
    consent: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/blood-donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to submit donor registration.");
        return;
      }
      setStatus("success");
      setForm({
        name: "",
        bloodGroup: "O+",
        mobile: "",
        location: "",
        consent: false,
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-3">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-bold text-emerald-900">
          {t.bloodPage.successTitle}
        </h3>
        <p className="text-sm text-emerald-800 max-w-md mx-auto">
          {t.bloodPage.successMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
        >
          {t.common.submit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700">
        <Lock className="w-4 h-4 text-[#0f294a] shrink-0 mt-0.5" />
        <span>{t.bloodPage.privacyNotice}</span>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="donor-name"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.bloodPage.name} *
          </label>
          <input
            id="donor-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>

        <div>
          <label
            htmlFor="donor-group"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.bloodPage.bloodGroup} *
          </label>
          <select
            id="donor-group"
            value={form.bloodGroup}
            onChange={(e) =>
              setForm({ ...form, bloodGroup: e.target.value as BloodGroup })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          >
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="donor-mobile"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.bloodPage.mobile} *
          </label>
          <input
            id="donor-mobile"
            type="tel"
            required
            placeholder="98XXXXXXXX"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>

        <div>
          <label
            htmlFor="donor-location"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.bloodPage.location} *
          </label>
          <input
            id="donor-location"
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>
      </div>

      <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0f294a] focus:ring-[#0f294a]"
        />
        <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {t.bloodPage.consent}
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white text-sm font-semibold shadow-xs transition-colors"
      >
        <Droplets className="w-4 h-4" />
        <span>{status === "loading" ? t.common.submitting : t.common.submit}</span>
      </button>
    </form>
  );
}
