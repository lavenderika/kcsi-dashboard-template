"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import en, { type TranslationKey } from "@/i18n/locales/en";
import id from "@/i18n/locales/id";

export type LocaleCode = "en" | "id";

const dictionaries: Record<LocaleCode, Record<string, string>> = {
  en: en as unknown as Record<string, string>,
  id: id as unknown as Record<string, string>,
};

type LocaleContextValue = {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: (key: TranslationKey | string, fallback?: string) => string;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: (key, fallback) => fallback ?? String(key),
});

export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("kcsi-locale");
    if (saved === "en" || saved === "id") {
      setLocaleState(saved);
      document.documentElement.lang = saved === "id" ? "id" : "en";
    }
  }, []);

  const setLocale = useCallback((code: LocaleCode) => {
    setLocaleState(code);
    window.localStorage.setItem("kcsi-locale", code);
    document.documentElement.lang = code === "id" ? "id" : "en";
  }, []);

  const t = useCallback(
    (key: TranslationKey | string, fallback?: string) => {
      const dict = dictionaries[locale] ?? dictionaries.en;
      return dict[key] ?? dictionaries.en[key] ?? fallback ?? String(key);
    },
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}
