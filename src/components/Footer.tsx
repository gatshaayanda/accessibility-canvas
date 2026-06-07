"use client";

import Link from "next/link";
import { FileText, ShieldCheck } from "lucide-react";

const LINKS = {
  home: "/",
  features: "/features",
  playground: "/playground",
  privacy: "/privacy",
  blog: "/blog",
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
      <div className="container py-10">
        <div className="grid gap-10 md:grid-cols-3">

          {/* SYSTEM INFO */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              System
            </h2>

            <p className="text-sm text-[var(--text-secondary)] leading-7">
              Accessibility-first UI demo focused on calm navigation,
              predictable layouts, and reduced cognitive load.
            </p>

            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <ShieldCheck size={14} />
              WCAG-inspired accessibility patterns
            </div>
          </section>

          {/* NAVIGATION */}
          <nav className="space-y-3" aria-label="Footer navigation">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              Navigation
            </h2>

            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href={LINKS.home}>Home</Link>
              </li>
              <li>
                <Link href={LINKS.features}>Features</Link>
              </li>
              <li>
                <Link href={LINKS.playground}>Playground</Link>
              </li>
              <li>
                <Link href={LINKS.blog}>Insights</Link>
              </li>
              <li>
                <Link href={LINKS.privacy}>Privacy</Link>
              </li>
            </ul>
          </nav>

          {/* PURPOSE */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              Purpose
            </h2>

            <p className="text-sm text-[var(--text-secondary)] leading-7">
              This project demonstrates accessibility-first design including
              keyboard navigation, calm UI principles, reduced motion support,
              and persistent user preferences.
            </p>

            <div className="pt-2 text-xs text-[var(--text-muted)]">
              Built as a testing surface for accessibility behavior validation.
            </div>
          </section>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-10 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)] flex flex-col gap-2 md:flex-row md:justify-between">
          <div>© {year} Accessibility Demo System</div>

          <div className="flex items-center gap-2">
            <FileText size={12} />
            <span>Calm UI • Accessibility-first • PWA-ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}