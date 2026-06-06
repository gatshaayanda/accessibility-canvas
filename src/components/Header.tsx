"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  BadgeInfo,
  Briefcase,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  RefreshCw,
  Sun,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";

const CLIENT_LOGIN_PATH = "/client/login";
const CLIENT_PORTAL_PATH = "/client/dashboard";

const SOCIALS = {
  github: "https://github.com/",
  twitter: "https://x.com/",
};

const primaryNav = [
  { label: "Home", href: "/", icon: <Globe size={18} /> },
  { label: "Features", href: "/features", icon: <BadgeInfo size={18} /> },
  { label: "Playground", href: "/playground", icon: <Briefcase size={18} /> },
  { label: "Contact", href: "/contact", icon: <MessageCircle size={18} /> },
];

function getCookie(name: string) {
  if (typeof document === "undefined") return "";

  const found = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));

  return found ? decodeURIComponent(found.split("=")[1] || "") : "";
}

function clearCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;`;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [online, setOnline] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const roleValue = getCookie("role");
    setAuthed(!!roleValue);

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
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const closeAll = () => setOpen(false);

  const onLogout = () => {
    clearCookie("role");
    clearCookie("user");
    setAuthed(false);
    closeAll();
    router.push("/");
  };

  const onSoftRefresh = () => window.location.reload();

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.dataset.theme = next ? "dark" : "light";
      return next;
    });
  };

  const brand = useMemo(
    () => (
      <Link
        href="/"
        onClick={closeAll}
        className="flex min-w-0 items-center gap-3 select-none"
        prefetch={false}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-white shadow-sm">
          <Globe size={18} />
        </div>

        <div className="min-w-0">
          <div className="truncate text-base font-extrabold text-[var(--text-primary)]">
            Accessibility Demo
          </div>
          <div className="truncate text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            PWA • Preferences • Calm UX
          </div>
        </div>
      </Link>
    ),
    []
  );

  return (
    <header className="w-full text-[var(--text-primary)]">
      {/* Skip link */}
      <a
        href="#main"
        className="sr-only rounded-md bg-white px-3 py-2 text-black focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60]"
      >
        Skip to content
      </a>

      {/* Top bar */}
      <div className="hidden border-b border-[var(--border)] bg-[var(--surface)] lg:block">
        <div className="container flex items-center justify-between py-2 text-sm text-[var(--text-secondary)]">
          <span>
            Accessibility-first PWA demo with persistent user preferences.
          </span>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${
                online
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {online ? <Wifi size={14} /> : <WifiOff size={14} />}
              {online ? "Online" : "Offline"}
            </span>

            <button
              onClick={toggleTheme}
              className="btn btn-outline"
              type="button"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              Theme
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container">
        <div className="flex items-center justify-between py-3 md:py-4">
          <div className="min-w-0 flex-1 lg:flex-none">{brand}</div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                prefetch={false}
                onClick={closeAll}
                className={`menu-link ${
                  isActive(item.href) ? "active" : ""
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              onClick={onSoftRefresh}
              className="btn btn-outline"
              type="button"
            >
              <RefreshCw size={16} />
              Reload
            </button>

            {!authed ? (
              <Link
                href={CLIENT_LOGIN_PATH}
                className="btn btn-primary"
                prefetch={false}
              >
                Client Login
              </Link>
            ) : (
              <>
                <Link
                  href={CLIENT_PORTAL_PATH}
                  className="btn btn-outline"
                  prefetch={false}
                >
                  Dashboard
                </Link>

                <button onClick={onLogout} className="btn btn-ghost">
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onSoftRefresh}
              className="btn btn-outline"
              type="button"
            >
              <RefreshCw size={16} />
            </button>

            {!authed ? (
              <Link href={CLIENT_LOGIN_PATH} className="btn btn-primary">
                Login
              </Link>
            ) : (
              <Link href={CLIENT_PORTAL_PATH} className="btn btn-primary">
                Portal
              </Link>
            )}

            <button
              onClick={() => setOpen((p) => !p)}
              className="btn btn-outline"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[70vh]" : "max-h-0"
        }`}
      >
        <div className="container py-4">
          <div className="flex flex-col gap-2">
            <div className="rounded-xl border border-[var(--border)] bg-white p-3 text-xs text-[var(--text-muted)]">
              This demo adapts UI based on accessibility preferences and
              system state.
            </div>

            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeAll}
                className={`menu-link justify-between ${
                  isActive(item.href) ? "active" : ""
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </span>
                <span>›</span>
              </Link>
            ))}

            <div className="my-2 h-px bg-[var(--border)]" />

            {!authed ? (
              <Link href={CLIENT_LOGIN_PATH} className="btn btn-primary w-full">
                Client Login
              </Link>
            ) : (
              <>
                <Link
                  href={CLIENT_PORTAL_PATH}
                  className="btn btn-outline w-full"
                >
                  Dashboard
                </Link>

                <button
                  onClick={onLogout}
                  className="btn btn-ghost w-full"
                  type="button"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}