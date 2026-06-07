"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  MessageCircle,
  Send,
  ShieldCheck,
  X,
  Wifi,
  WifiOff,
} from "lucide-react";

type Msg = { sender: "user" | "bot"; text: string };

type Lang = "en" | "es";

const STORAGE_KEY = "access_chat_history_v1";

const copy = {
  en: {
    title: "Assistant",
    offline: "You are offline. Showing limited guidance.",
    welcome:
      "Hi 👋 I’m the accessibility assistant for this demo.\n\nI can help you with:\n• Navigation\n• Accessibility features\n• Calm mode / contrast / font settings\n• Understanding this system",
    fallback:
      "I can help you explore this accessibility system. What would you like to know?",
    suggestions: [
      "What is Calm Mode?",
      "How do I change text size?",
      "What does this demo do?",
      "How does accessibility work here?",
    ],
  },

  es: {
    title: "Asistente",
    offline: "Estás sin conexión. Respuestas limitadas.",
    welcome:
      "Hola 👋 Soy el asistente de accesibilidad de esta demo.\n\nPuedo ayudarte con:\n• Navegación\n• Funciones de accesibilidad\n• Modo calma / contraste / texto\n• Entender este sistema",
    fallback:
      "Puedo ayudarte a explorar este sistema. ¿Qué necesitas?",
    suggestions: [
      "¿Qué es el modo calma?",
      "¿Cómo cambio el tamaño del texto?",
      "¿Qué hace esta demo?",
      "¿Cómo funciona la accesibilidad?",
    ],
  },
} as const;

function safeParse<T>(v: string | null): T | null {
  if (!v) return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [online, setOnline] = useState(true);
  const [unread, setUnread] = useState(0);

  const lang: Lang = "en"; // later wired to global context

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const t = copy[lang];

  useEffect(() => {
    const saved = safeParse<Msg[]>(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) setMessages(saved);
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
    const update = () => setOnline(navigator.onLine);

    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);

    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    setUnread(0);

    if (messages.length === 0) {
      setMessages([{ sender: "bot", text: t.welcome }]);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const pushBot = (text: string) => {
    setMessages((p) => [...p, { sender: "bot", text }]);
  };

  function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg) return;

    setMessages((p) => [...p, { sender: "user", text: msg }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      if (!online) {
        pushBot(t.offline);
        return;
      }

      pushBot(t.fallback);
    }, 400);
  }

  const suggestions = useMemo(() => t.suggestions, [t]);

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[var(--brand-primary)] text-white shadow-lg"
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
          className="fixed bottom-6 right-6 z-50 flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-lg"
          style={{ width: "min(92vw, 24rem)", height: 360 }}
        >
          {/* HEADER */}
          <div className="border-b border-[var(--border)] p-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold">{t.title}</div>

              <button onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="mt-2 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              {online ? <Wifi size={14} /> : <WifiOff size={14} />}
              {online ? "Online" : "Offline"}
              <ShieldCheck size={14} className="ml-2" />
              Accessibility demo assistant
            </div>
          </div>

          {/* MESSAGES */}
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
                      : "bg-[var(--surface)]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {typing && <div className="text-xs">typing…</div>}

            <div ref={bottomRef} />
          </div>

          {/* SUGGESTIONS */}
          <div className="border-t border-[var(--border)] p-2 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border px-3 py-1 text-xs"
              >
                {s}
              </button>
            ))}
          </div>

          {/* INPUT */}
          <div className="border-t border-[var(--border)] p-2 flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              className="flex-1 rounded-lg border px-2 py-1 text-sm"
              placeholder="Ask about accessibility..."
            />

            <button
              onClick={() => send()}
              className="rounded-lg bg-[var(--brand-primary)] px-3 text-white"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}