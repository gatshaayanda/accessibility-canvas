import { NextResponse } from "next/server";

type BotResponse = {
  reply: string;
  suggestions?: string[];
};

const SUGGESTIONS = {
  HELP: "Help",
  EXPLORE: "Explore features",
  NAVIGATE: "Navigate page",
  ACCESSIBILITY: "Accessibility controls",
  ABOUT: "What is this system?",
  RESET: "Reset help",
} as const;

type Suggestion = typeof SUGGESTIONS[keyof typeof SUGGESTIONS];

function format(text: string) {
  return text
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function reply(text: string, suggestions?: Suggestion[]): BotResponse {
  return {
    reply: format(text),
    suggestions,
  };
}

/* -----------------------------
   CORE RESPONSES
------------------------------*/

function help(): BotResponse {
  return reply(
    [
      "I can help you understand this accessibility system.",
      "",
      "You can ask about:",
      "• accessibility controls (font, calm mode, contrast)",
      "• how to navigate the pages",
      "• what this demo is for",
      "• how features work together",
    ].join("\n"),
    [SUGGESTIONS.ACCESSIBILITY, SUGGESTIONS.NAVIGATE, SUGGESTIONS.ABOUT]
  );
}

function explore(): BotResponse {
  return reply(
    [
      "This system demonstrates accessibility-first UI design.",
      "",
      "Key areas you can explore:",
      "• Home page (overview)",
      "• Features page (capabilities)",
      "• Playground (live controls)",
    ].join("\n"),
    [SUGGESTIONS.NAVIGATE, SUGGESTIONS.ACCESSIBILITY]
  );
}

function navigate(): BotResponse {
  return reply(
    [
      "Navigation help:",
      "",
      "Top bar → main sections",
      "Features → system capabilities",
      "Playground → change settings live",
    ].join("\n"),
    [SUGGESTIONS.EXPLORE, SUGGESTIONS.ACCESSIBILITY]
  );
}

function accessibility(): BotResponse {
  return reply(
    [
      "Accessibility controls in this system:",
      "",
      "• Font size scaling",
      "• Calm mode (reduces visual noise)",
      "• High contrast mode",
      "• Reduced motion support (CSS-based)",
      "",
      "All settings are applied globally via data attributes.",
    ].join("\n"),
    [SUGGESTIONS.NAVIGATE, SUGGESTIONS.EXPLORE]
  );
}

function about(): BotResponse {
  return reply(
    [
      "This is an accessibility-first Progressive Web App demo.",
      "",
      "It demonstrates:",
      "• cognitive accessibility principles",
      "• predictable UI structure",
      "• preference-based customization",
      "• calm, low-stimulation design patterns",
    ].join("\n"),
    [SUGGESTIONS.HELP, SUGGESTIONS.EXPLORE]
  );
}

function fallback(): BotResponse {
  return reply(
    [
      "I didn’t fully understand that request.",
      "",
      "Try asking about:",
      "• accessibility controls",
      "• navigation",
      "• what this system does",
    ].join("\n"),
    [SUGGESTIONS.HELP, SUGGESTIONS.ACCESSIBILITY]
  );
}

/* -----------------------------
   ROUTER
------------------------------*/

function detect(text: string): BotResponse {
  const t = text.toLowerCase().trim();

  if (!t) return help();

  if (t.match(/\b(help|menu|start)\b/)) return help();

  if (t.match(/\b(explore|features|overview)\b/)) return explore();

  if (t.match(/\b(navigate|where|page|go)\b/)) return navigate();

  if (t.match(/\b(font|calm|contrast|accessibility|settings)\b/))
    return accessibility();

  if (t.match(/\b(what|about|why|system)\b/)) return about();

  return fallback();
}

/* -----------------------------
   API
------------------------------*/

export async function POST(req: Request) {
  let raw = "";

  try {
    const body = await req.json();
    raw = String(body?.message ?? "");
  } catch {
    raw = "";
  }

  return NextResponse.json(detect(raw));
}