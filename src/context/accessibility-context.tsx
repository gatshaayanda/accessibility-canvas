"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  AccessibilityPreferences,
  getPreferences,
  updatePreferences,
} from "@/lib/preferences";

type AccessibilityContextType = {
  preferences: AccessibilityPreferences;
  setPreference: <K extends keyof AccessibilityPreferences>(
    key: K,
    value: AccessibilityPreferences[K]
  ) => void;
};

const AccessibilityContext =
  createContext<AccessibilityContextType | null>(null);

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
const [preferences, setPreferences] =
  useState<AccessibilityPreferences>(() => {
    if (typeof window === "undefined") {
      return {
        reducedMotion: false,
        highContrast: false,
        largeText: false,
        focusMode: false,
      };
    }

    return getPreferences().accessibility;
  });

  useEffect(() => {
    const prefs = getPreferences();
    setPreferences(prefs.accessibility);
  }, []);

  const setPreference = <K extends keyof AccessibilityPreferences>(
    key: K,
    value: AccessibilityPreferences[K]
  ) => {
    const updated = { ...preferences, [key]: value };
    setPreferences(updated);

    updatePreferences({
      accessibility: updated,
    });
  };

  return (
    <AccessibilityContext.Provider value={{ preferences, setPreference }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx)
    throw new Error(
      "useAccessibility must be used inside AccessibilityProvider"
    );
  return ctx;
}