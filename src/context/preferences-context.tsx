"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  AppPreferences,
  getPreferences,
  updatePreferences,
  Language,
} from "@/lib/preferences";

type PreferencesContextType = {
  preferences: AppPreferences;
  setLanguage: (lang: Language) => void;
  updateAccessibility: (partial: Partial<AppPreferences["accessibility"]>) => void;
};

const PreferencesContext =
  createContext<PreferencesContextType | null>(null);

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [preferences, setPreferences] = useState<AppPreferences>(
    getPreferences()
  );

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);

  const setLanguage = (lang: Language) => {
    const updated = updatePreferences({ language: lang });
    setPreferences(updated);
  };

  const updateAccessibility = (
    partial: Partial<AppPreferences["accessibility"]>
  ) => {
    const updated = updatePreferences({
      accessibility: {
        ...preferences.accessibility,
        ...partial,
      },
    });
    setPreferences(updated);
  };

  return (
    <PreferencesContext.Provider
      value={{ preferences, setLanguage, updateAccessibility }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx)
    throw new Error("usePreferences must be used inside PreferencesProvider");
  return ctx;
}