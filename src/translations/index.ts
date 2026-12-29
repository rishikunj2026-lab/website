import { en, type TranslationDictionary } from "./en";
import { hi } from "./hi";
import type { SupportedLanguage } from "@/lib/config";

export const translations: Record<SupportedLanguage, TranslationDictionary> = {
  en,
  hi,
};

export type { TranslationDictionary };
