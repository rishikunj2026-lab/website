"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_LANGUAGE, type SupportedLanguage } from "@/lib/config";
import { translations, type TranslationDictionary } from "@/translations";

interface LanguageContextValue {
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: translations[DEFAULT_LANGUAGE],
});

const STORAGE_KEY = "rishikunj_lang";

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<SupportedLanguage>(DEFAULT_LANGUAGE);

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "en" || saved === "hi") {
          setLangState(saved);
          document.documentElement.lang = saved;
        } else {
          document.documentElement.lang = DEFAULT_LANGUAGE;
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
  }, []);

  const setLang = useCallback((nextLang: SupportedLanguage) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore
    }
    document.documentElement.lang = nextLang;
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang],
    }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
