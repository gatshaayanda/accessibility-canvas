import { NextResponse } from "next/server";

type BotResponse = {
  reply: string;
  suggestions?: string[];
};

const SUGGESTIONS = {
  HELP: "Help",
  EXPLORE: "Explore options",
  ASK: "Ask a question",
  NAVIGATE: "Navigate page",
  CONTACT: "Contact support",
  RESET: "Reset",
  INFO: "More info",
} as const;

type Suggestion = typeof SUGGESTIONS[keyof typeof SUGGESTIONS];

const normalize = (text: string) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const has = (text: string, patterns: (string | RegExp)[]) =>
  patterns.some((p) =>
    p instanceof RegExp ? p.test(text) : text.includes(p)
  );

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
   CORE RESPONSES (NEUTRAL SYSTEM)
------------------------------*/

function getHelp(): BotResponse {
  return reply(
    [
      "Help options available.",
      "",
      "You can:",
      "• ask a question",
      "• request navigation help",
      "• request page explanation",
      "• reset conversation",
    ].join("\n"),
    [SUGGESTIONS.ASK, SUGGESTIONS.NAVIGATE, SUGGESTIONS.INFO]
  );
}

function getExplore(): BotResponse {
  return reply(
    [
      "Explore options:",
      "",
      "Use this to:",
      "• view available sections",
      "• understand page features",
      "• find where actions are located",
    ].join("\n"),
    [SUGGESTIONS.NAVIGATE, SUGGESTIONS.INFO]
  );
}

function getAsk(): BotResponse {
  return reply(
    [
      "Ask a question.",
      "",
      "You can type anything related to the page or system.",
      "Example:",
      "• what can I do here",
      "• where is a feature located",
    ].join("\n"),
    [SUGGESTIONS.HELP, SUGGESTIONS.NAVIGATE]
  );
}

function getNavigate(): BotResponse {
  return reply(
    [
      "Navigation help available.",
      "",
      "You can request:",
      "• where something is",
      "• how to use a feature",
      "• what each section does",
    ].join("\n"),
    [SUGGESTIONS.EXPLORE, SUGGESTIONS.INFO]
  );
}

function getContact(): BotResponse {
  return reply(
    [
      "Contact option selected.",
      "",
      "You can request support through available channels.",
      "Or describe your issue for guidance.",
    ].join("\n"),
    [SUGGESTIONS.HELP, SUGGESTIONS.ASK]
  );
}

function getInfo(): BotResponse {
  return reply(
    [
      "Information mode.",
      "",
      "This system is designed for:",
      "• clarity",
      "• accessibility",
      "• low cognitive load interaction",
      "",
      "You can ask for help at any time.",
    ].join("\n"),
    [SUGGESTIONS.HELP, SUGGESTIONS.EXPLORE]
  );
}

function fallback(): BotResponse {
  return reply(
    [
      "Input not clearly recognized.",
      "",
      "You can:",
      "• ask a question",
      "• request help",
      "• request navigation support",
    ].join("\n"),
    [SUGGESTIONS.HELP, SUGGESTIONS.ASK, SUGGESTIONS.EXPLORE]
  );
}

/* -----------------------------
   ROUTER
------------------------------*/

function detect(text: string): BotResponse {
  if (!text) return getHelp();

  if (has(text, [/\b(help|start|menu)\b/])) return getHelp();

  if (has(text, [/\b(explore|browse|options)\b/])) return getExplore();

  if (has(text, [/\b(ask|question)\b/])) return getAsk();

  if (has(text, [/\b(navigate|where|location|find)\b/])) return getNavigate();

  if (has(text, [/\b(contact|support)\b/])) return getContact();

  if (has(text, [/\b(info|information|about)\b/])) return getInfo();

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

  const text = normalize(raw);
  return NextResponse.json(detect(text));
}