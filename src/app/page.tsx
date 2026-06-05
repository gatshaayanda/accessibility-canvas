"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Crosshair,
  Clock, // ✅ FIX: replaced Clock3
  FileText,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  WifiOff,
} from "lucide-react";
import { collection, getDocs } from "firebase/firestore";

import { firestore } from "@/utils/firebaseConfig";

type Highlight = {
  id: string;
  imageUrl?: string;
  title?: string;
  desc?: string;
  showOnHome?: boolean;
  order?: number;
  isHero?: boolean;
};

type HomeCachePayload = {
  savedAt: string;
  hero: Highlight | null;
  gallery: Highlight[];
};

const WHATSAPP_NUMBER = "+26773820883";

// ✅ CONFIRMED: keep this unchanged (safe + correct key for caching layer)
const HOME_CACHE_KEY = "sparkle_legacy_home_highlights_v1";

const FALLBACK_IMAGE = "/placeholder.png";

/* =========================================================
   Helpers
   ========================================================= */

function waLink(message: string) {
  const digits = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function safeImageSrc(src?: string) {
  const clean = src?.trim();

  if (!clean) return FALLBACK_IMAGE;

  if (
    clean.startsWith("/") ||
    clean.startsWith("http://") ||
    clean.startsWith("https://") ||
    clean.startsWith("data:")
  ) {
    return clean;
  }

  return FALLBACK_IMAGE;
}

function readHomeCache(): HomeCachePayload | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(HOME_CACHE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as HomeCachePayload;

    if (!parsed || typeof parsed !== "object") return null;
    if (!Array.isArray(parsed.gallery)) return null;

    return parsed;
  } catch {
    return null;
  }
}

function saveHomeCache(hero: Highlight | null, gallery: Highlight[]) {
  if (typeof window === "undefined") return;

  try {
    const payload: HomeCachePayload = {
      savedAt: new Date().toISOString(),
      hero,
      gallery,
    };

    localStorage.setItem(HOME_CACHE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn("Could not save homepage highlights for offline use:", error);
  }
}

function formatCacheTime(value?: string) {
  if (!value) return "";

  try {
    return new Date(value).toLocaleString("en-BW", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [hero, setHero] = useState<Highlight | null>(null);
  const [gallery, setGallery] = useState<Highlight[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingCachedData, setUsingCachedData] = useState(false);
  const [cacheSavedAt, setCacheSavedAt] = useState("");

  useEffect(() => {
    let alive = true;

    async function loadHighlights() {
      const cached = readHomeCache();

      if (cached) {
        setHero(cached.hero || null);
        setGallery(cached.gallery || []);
        setUsingCachedData(true);
        setCacheSavedAt(cached.savedAt);
        setLoading(false);
      }

      try {
        const snap = await getDocs(collection(firestore, "highlights"));

        const data = snap.docs
          .map((docSnap) => ({
            id: docSnap.id,
            ...(docSnap.data() as Omit<Highlight, "id">),
          }))
          .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

        const heroPick = data.find((item) => !!item.isHero) || data[0] || null;

        const homeCards = data
          .filter((item) => item.showOnHome && !item.isHero)
          .slice(0, 4);

        if (!alive) return;

        setHero(heroPick);
        setGallery(homeCards);
        setUsingCachedData(false);
        setCacheSavedAt(new Date().toISOString());

        saveHomeCache(heroPick, homeCards);
      } catch (error) {
        console.error("Home highlights load failed:", error);

        if (!alive) return;

        const fallback = readHomeCache();

        if (fallback) {
          setHero(fallback.hero || null);
          setGallery(fallback.gallery || []);
          setUsingCachedData(true);
          setCacheSavedAt(fallback.savedAt);
        } else {
          setHero(null);
          setGallery([]);
          setUsingCachedData(false);
          setCacheSavedAt("");
        }
      } finally {
        if (alive) setLoading(false);
      }
    }

    loadHighlights();

    return () => {
      alive = false;
    };
  }, []);

  /* =========================================================
     UI DATA (Trigger Ready Inc redesign)
     ========================================================= */

  const quickCards = useMemo(
    () => [
      {
        icon: <Target size={18} />,
        title: "Birthday Packages",
        desc: "Action-packed birthday experiences with equipment, safety gear and paintballs included.",
        href: "/packages/birthdays",
      },
      {
        icon: <Users size={18} />,
        title: "Corporate Team Building",
        desc: "Structured team-building sessions designed to improve communication and teamwork.",
        href: "/packages/corporate",
      },
      {
        icon: <Crosshair size={18} />,
        title: "Combat Sessions",
        desc: "Competitive tactical battles for friends, squads and adventure seekers.",
        href: "/packages/combat",
      },
      {
        icon: <Calendar size={18} />,
        title: "Private Events",
        desc: "Exclusive bookings for schools, clubs and special occasions.",
        href: "/packages/private",
      },
    ],
    []
  );

  const supportSteps = useMemo(
    () => [
      {
        title: "Request A Quote",
        desc: "Tell us your event type, estimated player count and preferred date.",
      },
      {
        title: "Secure Your Booking",
        desc: "Pay the required deposit to reserve your preferred session slot.",
      },
      {
        title: "Get Trigger Ready",
        desc: "Arrive on game day and enjoy an unforgettable tactical paintball experience.",
      },
    ],
    []
  );

  const valueCards = useMemo(
    () => [
      {
        icon: <FileText size={18} />,
        title: "Professional Quotations",
        desc: "Receive professionally branded quotations with automatic deposit calculations.",
      },
      {
        icon: <ShieldCheck size={18} />,
        title: "Booking Control",
        desc: "Track quotations, deposits, confirmations and event status from one system.",
      },
      {
        icon: <Calendar size={18} />,
        title: "Event Scheduling",
        desc: "Manage upcoming sessions, private events and field availability efficiently.",
      },
    ],
    []
  );

  return (
    <main
      id="main"
      className="overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* =========================================================
          HERO SECTION
          ========================================================= */}
      <section className="page-shell relative">
        <div className="container">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            
            {/* LEFT: TEXT */}
            <div className="space-y-6">
              <div className="eyebrow">
                <ShieldCheck size={15} />
                Botswana • Paintball • Bookings • Events
              </div>

              {usingCachedData ? (
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]">
                  <WifiOff
                    size={14}
                    className="shrink-0 text-[var(--brand-primary-strong)]"
                  />
                  <span>
                    Showing saved offline homepage content
                    {cacheSavedAt
                      ? ` • Updated ${formatCacheTime(cacheSavedAt)}`
                      : ""}
                  </span>
                </div>
              ) : null}

              <div className="space-y-4">
                <h1 className="max-w-[14ch]">
                  Tactical paintball experiences built for adrenaline, teams, and events.
                </h1>

                <p className="lead max-w-[60ch]">
                  Trigger Ready Inc helps you book, manage, and run paintball events with
                  structured sessions, clear pricing, and fast WhatsApp-based coordination.
                </p>
              </div>

              {/* CTA ROW */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={waLink(
                    "Hi Trigger Ready 👋 I’d like to book a paintball session.\n\nEvent type:\nDate:\nNumber of players:\nLocation:"
                  )}
                  className="btn btn-primary"
                >
                  <MessageCircle size={18} />
                  Book on WhatsApp
                </a>

                <Link
                  href="/packages/birthdays"
                  prefetch={false}
                  className="btn btn-outline"
                >
                  View Packages
                  <ArrowRight size={18} />
                </Link>

                <Link href="/contact" prefetch={false} className="btn btn-ghost">
                  <FileText size={18} />
                  Contact Us
                </Link>
              </div>

              {/* BADGES */}
              <div className="flex flex-wrap gap-2">
                <span className="badge">
                  <Sparkles size={14} />
                  Birthday Events
                </span>
                <span className="badge">
                  <Sparkles size={14} />
                  Corporate Team Building
                </span>
                <span className="badge badge-neutral">
                  <Clock size={14} />
                  Fast Booking Response
                </span>
              </div>

              {/* QUICK TRUST POINTS */}
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Structured game sessions",
                  "Safety-first experience",
                  "Fast WhatsApp coordination",
                ].map((item) => (
                  <div key={item} className="card-outline-gold">
                    <div className="card-inner flex items-start gap-3">
                      <span className="mt-0.5 text-[var(--brand-primary)]">
                        <CheckCircle2 size={18} />
                      </span>
                      <p className="text-sm font-semibold text-[var(--text-secondary)]">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: HERO CARD */}
            <div className="relative">
              <div className="card-elevated overflow-hidden">

                {/* IMAGE */}
                <div className="relative min-h-[420px] bg-[linear-gradient(180deg,#fffefb_0%,#f7f1e4_100%)]">
                  <div className="relative h-[260px] w-full overflow-hidden bg-[var(--surface-2)] md:h-[300px]">
                    <img
                      src={safeImageSrc(hero?.imageUrl)}
                      alt={hero?.title || "Trigger Ready highlight"}
                      className="h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />

                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.18)_100%)]" />
                  </div>

                  {/* CONTENT */}
                  <div className="relative z-10 flex flex-col justify-between p-6 md:p-8">
                    <div className="space-y-4">
                      
                      <div className="inline-flex w-fit items-center rounded-full border border-[var(--border-strong)] bg-white/90 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--brand-primary-strong)]">
                        Trigger Ready Inc
                      </div>

                      <div className="frame-gold p-5">
                        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--brand-primary-strong)]">
                          Welcome
                        </p>

                        <h2 className="mt-2 text-2xl">
                          {hero?.title ||
                            "Book structured paintball events with ease."}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                          {hero?.desc ||
                            "Manage birthdays, corporate events and private sessions with a system built for speed, clarity and coordination."}
                        </p>
                      </div>
                    </div>

                    {/* INFO CARDS */}
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <div className="card-outline-gold">
                        <div className="card-inner">
                          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--brand-primary-strong)]">
                            Events
                          </p>
                          <p className="mt-2 text-sm text-[var(--text-secondary)]">
                            Birthdays, corporate team building, private bookings.
                          </p>
                        </div>
                      </div>

                      <div className="card-outline-gold">
                        <div className="card-inner">
                          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--brand-primary-strong)]">
                            System
                          </p>
                          <p className="mt-2 text-sm text-[var(--text-secondary)]">
                            Quotes, scheduling, deposits, and event tracking.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <a
                        href={waLink(
                          "Hi Trigger Ready 👋 I need help planning an event.\n\nEvent type:\nDate:\nPlayers:\nBudget:"
                        )}
                        className="btn btn-outline w-full justify-center"
                      >
                        <MessageCircle size={18} />
                        Plan My Event
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {loading ? (
                <p className="mt-3 text-xs font-semibold text-[var(--text-muted)]">
                  Loading latest event data…
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          QUICK PACKAGES SECTION
          ========================================================= */}
      <section className="section-shell">
        <div className="container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="eyebrow">Packages</div>
              <h2 className="section-title">
                Choose your experience type.
              </h2>
              <p className="section-copy">
                Structured packages designed for different group sizes and event types.
              </p>
            </div>

            <Link href="/contact" prefetch={false} className="btn btn-outline">
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickCards.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                prefetch={false}
                className="card group block overflow-hidden"
              >
                <div className="card-inner flex h-full flex-col">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--brand-tint)] text-[var(--brand-primary-strong)]">
                    {item.icon}
                  </div>

                  <h3 className="text-lg">{item.title}</h3>

                  <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                    {item.desc}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[var(--brand-primary-strong)]">
                    Explore
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}