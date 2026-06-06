"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Language, getPreferences, setLanguage } from "@/lib/preferences";

type LanguageContextType = {
  language: Language;
  setLang: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLangState] = useState<Language>("en");

  useEffect(() => {
    const prefs = getPreferences();
    setLangState(prefs.language);
  }, []);

  const setLang = (lang: Language) => {
    setLangState(lang);
    setLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}