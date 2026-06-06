"use client";

import { useEffect, useState } from "react";

/**
 * Accessibility Demo Loader
 *
 * Accessibility-first loading experience:
 * - Calm visual presentation
 * - Respects reduced motion
 * - Clear loading status
 * - Low-stimulation design
 * - Demonstrates accessibility project branding
 */
export default function AdminHubLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fade = window.setTimeout(() => setFading(true), 1400);
    const hide = window.setTimeout(() => setVisible(false), 2200);

    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hide);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Accessibility First Demo"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-700 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background: `
          radial-gradient(circle at top, rgba(0,0,0,0.03), transparent 30%),
          linear-gradient(180deg, #ffffff 0%, var(--background) 100%)
        `,
        color: "var(--text-primary)",
        fontFamily: "var(--font-sans)",
        isolation: "isolate",
      }}
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[15%] h-44 w-44 -translate-x-1/2 rounded-full bg-[rgba(0,0,0,0.03)] blur-3xl" />
        <div className="absolute bottom-[20%] left-[15%] h-24 w-24 rounded-full bg-[rgba(0,0,0,0.02)] blur-3xl" />
        <div className="absolute right-[12%] top-[24%] h-28 w-28 rounded-full bg-[rgba(0,0,0,0.025)] blur-3xl" />
      </div>

      {/* Accessible icon */}
      <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[var(--border)] bg-white shadow-[var(--shadow-md)]" />

        <svg
          viewBox="0 0 80 80"
          width="72"
          height="72"
          className="relative z-10 animate-float"
          aria-hidden="true"
        >
          <circle
            cx="40"
            cy="40"
            r="28"
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="2.5"
          />

          <path
            d="M40 18v44"
            stroke="var(--brand-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M22 32h36"
            stroke="var(--brand-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M22 48h36"
            stroke="var(--brand-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Text */}
      <div className="relative z-10 text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
          Accessibility First
        </p>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
          Demo Experience
        </h1>

        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Loading your saved preferences...
        </p>
      </div>

      {/* Progress */}
      <div className="relative z-10 mt-8 w-56">
        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-3)]">
          <span className="loader-bar block h-full w-1/3 rounded-full" />
        </div>
      </div>

      <div className="relative z-10 mt-4 text-xs text-[var(--text-muted)]">
        Applying accessibility settings
      </div>

      <style jsx>{`
        .loader-bar {
          background: linear-gradient(
            90deg,
            var(--brand-primary) 0%,
            var(--brand-secondary) 50%,
            var(--brand-primary) 100%
          );
          animation: shimmer 2s ease-in-out infinite;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-150%);
          }
          50% {
            transform: translateX(40%);
          }
          100% {
            transform: translateX(170%);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}