"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Language Switcher"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === "en"
            ? "bg-[#0f294a] text-white shadow-xs"
            : "text-slate-700 hover:text-[#0f294a]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === "hi"
            ? "bg-[#0f294a] text-white shadow-xs"
            : "text-slate-700 hover:text-[#0f294a]"
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
