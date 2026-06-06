"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Keyboard,
  Languages,
  Moon,
  ShieldCheck,
  Sparkles,
  Type,
  Wifi,
} from "lucide-react";

export default function HomePage() {
  const featureCards = useMemo(
    () => [
      {
        icon: <Moon size={20} />,
        title: "Calm Mode",
        description:
          "Reduce visual noise, soften presentation, and improve readability for neurodivergent-friendly experiences.",
      },
      {
        icon: <Type size={20} />,
        title: "Readable Typography",
        description:
          "Support for larger text sizes and improved readability preferences.",
      },
      {
        icon: <Keyboard size={20} />,
        title: "Keyboard Accessibility",
        description:
          "Designed to be navigated without a mouse using visible focus indicators and logical navigation.",
      },
      {
        icon: <Languages size={20} />,
        title: "Instant Language Switching",
        description:
          "Switch between English and Spanish without page reloads.",
      },
      {
        icon: <ShieldCheck size={20} />,
        title: "Persistent Preferences",
        description:
          "Accessibility settings remain available across sessions and devices.",
      },
      {
        icon: <Wifi size={20} />,
        title: "Offline-Aware PWA",
        description:
          "Installable experience with preference persistence and graceful offline behavior.",
      },
    ],
    []
  );

  const principles = useMemo(
    () => [
      "Accessibility-first thinking",
      "Predictable navigation",
      "No hidden interactions",
      "Reduced motion support",
      "High contrast support",
      "Persistent personalization",
    ],
    []
  );

  return (
    <main className="overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* HERO */}
      <section className="page-shell">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <div className="eyebrow">
                <Sparkles size={14} />
                Accessibility • Inclusion • PWA
              </div>

              <div className="space-y-4">
                <h1>
                  Accessibility-first design built for real people.
                </h1>

                <p className="lead">
                  This demonstration project showcases cognitive accessibility,
                  neurodivergent-friendly UX, persistent user preferences,
                  language switching, calm mode, and modern Progressive Web App
                  thinking.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/playground" className="btn btn-primary">
                  Explore Playground
                  <ArrowRight size={18} />
                </Link>

                <Link href="/features" className="btn btn-outline">
                  Accessibility Features
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Calm Mode",
                  "EN / ES Switching",
                  "Preference Persistence",
                ].map((item) => (
                  <div key={item} className="card">
                    <div className="card-inner flex items-center gap-3">
                      <CheckCircle2
                        size={18}
                        className="text-[var(--success)]"
                      />
                      <p className="text-sm font-semibold">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-inner space-y-5">
                <div className="badge">
                  Demo Preference Preview
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-[var(--border)] p-4">
                    <p className="font-semibold">Language</p>
                    <p className="muted">English / Español</p>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] p-4">
                    <p className="font-semibold">Typography</p>
                    <p className="muted">Default • Large • Extra Large</p>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] p-4">
                    <p className="font-semibold">Accessibility Modes</p>
                    <p className="muted">
                      Calm Mode • High Contrast • Reduced Motion
                    </p>
                  </div>
                </div>

                <Link
                  href="/playground"
                  className="btn btn-outline w-full justify-center"
                >
                  Try Accessibility Controls
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY PRINCIPLES */}
      <section className="section-shell">
        <div className="container">
          <div className="mb-8">
            <div className="eyebrow">Key Principles</div>
            <h2 className="section-title">
              Accessibility demonstrated through behavior.
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((item) => (
              <div key={item} className="card">
                <div className="card-inner flex items-center gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-[var(--success)]"
                  />
                  <span className="font-semibold">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-shell">
        <div className="container">
          <div className="mb-8">
            <div className="eyebrow">Accessibility Features</div>
            <h2>Inclusive design patterns in practice.</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((feature) => (
              <div key={feature.title} className="card">
                <div className="card-inner">
                  <div className="mb-4 inline-flex rounded-xl border border-[var(--border)] p-3">
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>

                  <p className="mt-3 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO CTA */}
      <section className="section-shell">
        <div className="container">
          <div className="card">
            <div className="card-inner text-center">
              <div className="mx-auto mb-4 w-fit badge">
                <Globe size={14} />
                Accessibility Playground
              </div>

              <h2>Experience the accessibility controls yourself.</h2>

              <p className="lead mx-auto mt-4 max-w-2xl">
                Test language switching, calm mode, contrast options,
                typography controls, motion preferences, and persistence
                behavior inside the interactive playground.
              </p>

              <div className="mt-6">
                <Link href="/playground" className="btn btn-primary">
                  Open Playground
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}