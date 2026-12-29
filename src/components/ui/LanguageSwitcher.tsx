"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full bg-[#FFF9ED] border border-[#F5B52E]/45 p-0.5 text-xs font-semibold shadow-2xs"
      role="group"
      aria-label="Language Switcher"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
          lang === "en"
            ? "bg-[#142C4C] text-white shadow-xs"
            : "text-[#667085] hover:text-[#142C4C]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
          lang === "hi"
            ? "bg-[#142C4C] text-white shadow-xs"
            : "text-[#667085] hover:text-[#142C4C]"
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
