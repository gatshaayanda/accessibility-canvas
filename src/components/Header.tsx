"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Globe,
  BadgeInfo,
  Briefcase,
  RefreshCw,
  Menu,
  X,
  Wifi,
  WifiOff,
  Languages,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

const nav = [
  { label: "Home", href: "/", icon: <Globe size={18} /> },
  { label: "Features", href: "/features", icon: <BadgeInfo size={18} /> },
  { label: "Playground", href: "/playground", icon: <Briefcase size={18} /> },
];

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  const [open, setOpen] = useState(false);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const toggleLang = () => setLang(lang === "en" ? "es" : "en");

  const LangButton = () => (
    <button onClick={toggleLang} className="btn btn-outline">
      <Languages size={16} />
      {lang.toUpperCase()}
    </button>
  );

  const brand = useMemo(
    () => (
      <Link
        href="/"
        className="flex items-center gap-3 select-none"
        onClick={() => setOpen(false)}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-white">
          <Globe size={18} />
        </div>

        <div className="leading-tight">
          <div className="text-base font-bold">Accessibility Demo</div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Calm • PWA • {lang.toUpperCase()}
          </div>
        </div>
      </Link>
    ),
    [lang]
  );

  return (
    <header className="w-full">
      {/* STATUS BAR (desktop only) */}
      <div className="hidden border-b border-[var(--border)] bg-[var(--surface)] lg:block">
        <div className="container flex items-center justify-between py-2 text-sm">
          <span className="text-[var(--text-secondary)]">
            Accessibility-first UI demo
          </span>

          <div className="flex items-center gap-3">
            <span
              className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                online
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {online ? <Wifi size={14} /> : <WifiOff size={14} />}
              {online ? "Online" : "Offline"}
            </span>

            <LangButton />
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {brand}

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`menu-link ${
                  isActive(item.href) ? "active" : ""
                }`}
                onClick={() => setOpen(false)}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-2 lg:flex">
            <LangButton />

            <button
              onClick={() => window.location.reload()}
              className="btn btn-outline"
            >
              <RefreshCw size={16} />
              Reload
            </button>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">
            <LangButton />

            <button
              onClick={() => window.location.reload()}
              className="btn btn-outline"
            >
              <RefreshCw size={16} />
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              className="btn btn-outline"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] transition-all duration-300 lg:hidden ${
          open ? "max-h-[70vh]" : "max-h-0"
        }`}
      >
        <div className="container py-4">
          <div className="flex flex-col gap-2">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`menu-link justify-between ${
                  isActive(item.href) ? "active" : ""
                }`}
                onClick={() => setOpen(false)}
              >
                <span className="flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </span>
                <span>›</span>
              </Link>
            ))}

            {/* MOBILE LANGUAGE (extra accessibility redundancy) */}
            <div className="mt-4 border-t border-[var(--border)] pt-4">
              <LangButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}