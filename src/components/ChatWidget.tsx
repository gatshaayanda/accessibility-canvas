"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ClipboardList,
  ExternalLink,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";

type Msg = { sender: "user" | "bot"; text: string };
type Stage = "idle" | "assist" | "lead";

type Lead = {
  name: string;
  phone: string;
  coverType: string;
  product: string;
  city: string;
  note: string;
};

const STORAGE_KEY = "access_chat_history_v1";
const LEAD_KEY = "access_chat_lead_v1";
const WHATSAPP_NUMBER = "+26772971852";

function waLink(message: string) {
  const digits = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function safeJsonParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function clampText(s: string, max = 900) {
  const t = (s || "").trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

function getPath() {
  if (typeof window === "undefined") return "";
  return window.location.pathname || "";
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("idle");

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);

  const [unread, setUnread] = useState(0);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [leadOpen, setLeadOpen] = useState(false);
  const [lead, setLead] = useState<Lead>({
    name: "",
    phone: "",
    coverType: "",
    product: "",
    city: "",
    note: "",
  });

  const SUGGESTIONS = useMemo(
    () => [
      "Get a quote",
      "Claims help",
      "What can I do here?",
      "Talk on WhatsApp",
    ],
    []
  );

  const fallback = useMemo(
    () =>
      "I can help you with quotes, claims, cover options, and navigating this page. What would you like to do?",
    []
  );

  useEffect(() => {
    const savedMsgs = safeJsonParse<Msg[]>(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(savedMsgs)) setMessages(savedMsgs);

    const savedLead = safeJsonParse<Partial<Lead>>(
      localStorage.getItem(LEAD_KEY)
    );
    if (savedLead) setLead((p) => ({ ...p, ...savedLead }));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));

    bottomRef.current?.scrollIntoView({ behavior: "smooth" });

    if (!open && messages.length) {
      const last = messages[messages.length - 1];
      if (last?.sender === "bot") setUnread((u) => u + 1);
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;

    setUnread(0);

    if (messages.length === 0) {
      setStage("assist");
      setMessages([
        {
          sender: "bot",
          text:
            "Hi 👋 I’m here to help.\n\nYou can ask about:\n• Insurance quotes\n• Claims support\n• How this page works\n• Where to click next",
        },
      ]);
      setSuggestions(SUGGESTIONS);

      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, messages.length, SUGGESTIONS]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const pushBot = (text: string) => {
    setMessages((p) => [...p, { sender: "bot", text: clampText(text) }]);
    setSuggestions(SUGGESTIONS);
  };

  async function sendMessage(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text) return;

    setMessages((p) => [...p, { sender: "user", text }]);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/fake-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, path: getPath() }),
      });

      const data = await res.json().catch(() => ({}));

      const reply =
        data?.reply?.trim() || fallback;

      setTyping(false);
      pushBot(reply);
      setStage("assist");
    } catch {
      setTyping(false);
      pushBot(fallback);
    }
  }

  const onSuggestion = (s: string) => {
    if (s === "Talk on WhatsApp") {
      window.location.href = waLink(
        "Hi 👋 I need help with insurance options."
      );
      return;
    }

    if (s === "Get a quote") {
      setLeadOpen(true);
      setStage("lead");
      pushBot("Fill in your details and I’ll prepare your WhatsApp quote.");
      return;
    }

    sendMessage(s);
  };

  const submitLead = () => {
    const clean = {
      name: lead.name.trim(),
      phone: lead.phone.trim(),
      coverType: lead.coverType.trim(),
      product: lead.product.trim(),
      city: lead.city.trim(),
      note: lead.note.trim(),
    };

    localStorage.setItem(LEAD_KEY, JSON.stringify(clean));

    const message = [
      "Hi 👋 I’d like a quote",
      "",
      `Name: ${clean.name || "-"}`,
      `Phone: ${clean.phone || "-"}`,
      `Cover: ${clean.coverType || "-"}`,
      `Product: ${clean.product || "-"}`,
      `City: ${clean.city || "-"}`,
      `Notes: ${clean.note || "-"}`,
    ].join("\n");

    setLeadOpen(false);
    setStage("assist");
    window.location.href = waLink(message);
  };

  const clearChat = () => {
    if (!confirm("Clear chat history?")) return;

    localStorage.removeItem(STORAGE_KEY);

    setMessages([
      {
        sender: "bot",
        text: "Chat reset. How can I help you today?",
      },
    ]);
    setSuggestions(SUGGESTIONS);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full border border-[var(--border)] bg-[var(--brand-primary)] text-white shadow-[var(--shadow-lg)]"
          aria-label="Open assistant"
        >
          <MessageCircle size={20} />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 rounded-full bg-[var(--danger)] px-2 text-xs">
              {unread}
            </span>
          )}
        </button>
      )}

      {open && (
        <div
          className="fixed bottom-6 right-6 z-50 flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-lg)]"
          style={{ width: "min(92vw, 24rem)", height: leadOpen ? 420 : 360 }}
          role="dialog"
          aria-label="Assistant"
        >
          {/* Header */}
          <div className="border-b border-[var(--border)] p-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-[var(--text-primary)]">
                Assistant
              </div>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="text-[var(--text-secondary)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-2 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <ShieldCheck size={14} />
              Secure help
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`mb-2 flex ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 ${
                    m.sender === "user"
                      ? "bg-[var(--brand-primary)] text-white"
                      : "bg-[var(--surface)] text-[var(--text-primary)]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="text-xs text-[var(--text-muted)]">
                typing…
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {!leadOpen && (
            <div className="border-t border-[var(--border)] p-2 flex flex-wrap gap-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => onSuggestion(s)}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-xs"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          {!leadOpen && (
            <div className="border-t border-[var(--border)] p-2 flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 rounded-lg border border-[var(--border)] px-2 py-1 text-sm"
                placeholder="Ask a question…"
              />

              <button
                onClick={() => sendMessage()}
                className="rounded-lg bg-[var(--brand-primary)] px-3 text-white"
              >
                <Send size={16} />
              </button>
            </div>
          )}

          {/* Lead form (simplified UI omitted for brevity focus) */}
          {leadOpen && (
            <div className="p-3 border-t border-[var(--border)] text-xs">
              <p className="mb-2 font-bold">Quote request</p>

              <button
                onClick={submitLead}
                className="w-full rounded-lg bg-[var(--brand-primary)] p-2 text-white"
              >
                Send to WhatsApp
              </button>

              <button
                onClick={() => setLeadOpen(false)}
                className="mt-2 w-full text-[var(--text-muted)]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}