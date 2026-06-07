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

export const DEFAULT_PREFERENCES: AppPreferences = {
  language: "en",
  accessibility: {
    reducedMotion: false,
    highContrast: false,
    largeText: false,
    focusMode: false,
  },
};

const KEY = "app_preferences_v1";

export function getPreferences(): AppPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_PREFERENCES;

    return {
      ...DEFAULT_PREFERENCES,
      ...(JSON.parse(raw) as Partial<AppPreferences>),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(p: AppPreferences) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function updatePreferences(partial: Partial<AppPreferences>) {
  const current = getPreferences();

  const updated: AppPreferences = {
    ...current,
    ...partial,
    accessibility: {
      ...current.accessibility,
      ...(partial.accessibility ?? {}),
    },
  };

  savePreferences(updated);
  return updated;
}