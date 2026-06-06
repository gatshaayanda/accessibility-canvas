export const PREFERENCES_KEYS = {
  language: "app_language_v1",
  accessibility: "app_accessibility_v1",
  preferences: "app_preferences_v1",
} as const;

export type Language = "en" | "es";

export type AccessibilityPreferences = {
  reducedMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
  focusMode: boolean;
};

export type AppPreferences = {
  language: Language;
  accessibility: AccessibilityPreferences;
};

const DEFAULT_PREFERENCES: AppPreferences = {
  language: "en",
  accessibility: {
    reducedMotion: false,
    highContrast: false,
    largeText: false,
    focusMode: false,
  },
};

export function getPreferences(): AppPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  try {
    const raw = localStorage.getItem(PREFERENCES_KEYS.preferences);
    if (!raw) return DEFAULT_PREFERENCES;

    return {
      ...DEFAULT_PREFERENCES,
      ...JSON.parse(raw),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: AppPreferences) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PREFERENCES_KEYS.preferences, JSON.stringify(prefs));
}

export function updatePreferences(partial: Partial<AppPreferences>) {
  const current = getPreferences();
  const updated = {
    ...current,
    ...partial,
    accessibility: {
      ...current.accessibility,
      ...(partial.accessibility || {}),
    },
  };

  savePreferences(updated);
  return updated;
}

export function setLanguage(lang: Language) {
  const current = getPreferences();
  const updated = { ...current, language: lang };
  savePreferences(updated);
  return updated;
}