"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, UserPlus } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function VolunteerForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    location: "",
    interestArea: t.volunteerPage.interestOptions[0],
    message: "",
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
      const res = await fetch("/api/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to submit registration.");
        return;
      }
      setStatus("success");
      setForm({
        fullName: "",
        mobile: "",
        email: "",
        location: "",
        interestArea: t.volunteerPage.interestOptions[0],
        message: "",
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
          {t.volunteerPage.successTitle}
        </h3>
        <p className="text-sm text-emerald-800 max-w-md mx-auto">
          {t.volunteerPage.successMessage}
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
            htmlFor="vol-name"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.volunteerPage.fullName} *
          </label>
          <input
            id="vol-name"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>
        <div>
          <label
            htmlFor="vol-mobile"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.volunteerPage.mobile} *
          </label>
          <input
            id="vol-mobile"
            type="tel"
            required
            placeholder="98XXXXXXXX"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="vol-email"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.volunteerPage.email}
          </label>
          <input
            id="vol-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>
        <div>
          <label
            htmlFor="vol-location"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            {t.volunteerPage.location} *
          </label>
          <input
            id="vol-location"
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="vol-interest"
          className="block text-sm font-semibold text-slate-700 mb-1.5"
        >
          {t.volunteerPage.interestArea} *
        </label>
        <select
          id="vol-interest"
          value={form.interestArea}
          onChange={(e) => setForm({ ...form, interestArea: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
        >
          {t.volunteerPage.interestOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="vol-message"
          className="block text-sm font-semibold text-slate-700 mb-1.5"
        >
          {t.volunteerPage.message}
        </label>
        <textarea
          id="vol-message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0f294a]"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0f294a] hover:bg-[#1a3b66] disabled:opacity-60 text-white text-sm font-semibold shadow-xs transition-colors"
      >
        <UserPlus className="w-4 h-4" />
        <span>{status === "loading" ? t.common.submitting : t.common.submit}</span>
      </button>
    </form>
  );
}
