export type Lang = "en" | "es";

type TranslationShape = {
  home: {
    title: string;
    subtitle: string;
    button1: string;
    button2: string;
  };
  features: {
    title: string;
  };
  playground: {
    title: string;
  };
};

export const translations: Record<Lang, TranslationShape> = {
  en: {
    home: {
      title: "Accessibility-first design built for real people.",
      subtitle:
        "This demonstration project showcases cognitive accessibility, neurodivergent-friendly UX, persistent user preferences, language switching, calm mode, and modern Progressive Web App thinking.",
      button1: "Explore Playground",
      button2: "Accessibility Features",
    },
    features: {
      title: "What this system actually supports",
    },
    playground: {
      title: "Control system state",
    },
  },

  es: {
    home: {
      title: "Diseño accesible creado para personas reales.",
      subtitle:
        "Este proyecto demuestra accesibilidad cognitiva, UX amigable para neurodivergencia, preferencias persistentes, cambio de idioma, modo calma y pensamiento PWA moderno.",
      button1: "Explorar Playground",
      button2: "Funciones de accesibilidad",
    },
    features: {
      title: "Lo que este sistema realmente soporta",
    },
    playground: {
      title: "Control del sistema",
    },
  },
};