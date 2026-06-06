"use client";

import type React from "react";
import { useId, useMemo } from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  "aria-label"?: string;
  variant?: "full" | "mark";
};

export default function LogoMkt({
  className = "",
  "aria-label": ariaLabel = "Application Logo",
  variant = "full",
  ...props
}: Props) {
  const id = useId().replace(/:/g, "");

  const ids = useMemo(
    () => ({
      gradId: `logo-grad-${id}`,
      glowId: `logo-glow-${id}`,
    }),
    [id]
  );

  return (
    <svg
      viewBox="0 0 360 64"
      role="img"
      aria-label={ariaLabel}
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-root ${className}`}
      {...props}
    >
      <defs>
        {/* soft accessible gradient (less contrast aggression) */}
        <linearGradient id={ids.gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a4976a" />
          <stop offset="100%" stopColor="#6f5d2b" />
        </linearGradient>

        <radialGradient id={ids.glowId} cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>

      {/* ICON MARK */}
      <g className="logo-mark" transform="translate(36,32)">
        {/* soft background glow */}
        <circle cx="0" cy="0" r="26" fill={`url(#${ids.glowId})`} />

        {/* core shape */}
        <path
          d="M0 -18c8.6 0 15.6 7 15.6 15.7 0 11.4-13 23.4-15.6 25.8-2.6-2.4-15.6-14.4-15.6-25.8C-15.6 -11-8.6 -18 0 -18Z"
          fill={`url(#${ids.gradId})`}
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.2"
        />

        {/* minimal check accent (kept for trust cue) */}
        <path
          d="M-7.8 2.2l3.5 3.6L8.2 -7.2"
          fill="none"
          stroke="rgba(23,20,17,0.75)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* TEXT (optional variant control) */}
      {variant === "full" && (
        <>
          <text
            x="74"
            y="36"
            fill="var(--text-primary)"
            fontFamily="var(--font-sans)"
            fontWeight="800"
            fontSize="20"
            letterSpacing="0.2"
            className="logo-title"
          >
            Application Name
          </text>

          <text
            x="74"
            y="52"
            fill="var(--text-muted)"
            fontFamily="var(--font-sans)"
            fontWeight="600"
            fontSize="10.5"
            letterSpacing="1.6"
            className="logo-subtitle"
          >
            SERVICE PLATFORM
          </text>
        </>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes gentleFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-1.5px);
          }
        }

        .logo-root {
          animation: fadeIn 0.4s ease-out forwards;
        }

        .logo-mark {
          animation: gentleFloat 6s ease-in-out infinite;
          transform-origin: center;
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.08));
        }

        .logo-title {
          opacity: 0;
          animation: fadeIn 0.5s ease forwards 0.1s;
        }

        .logo-subtitle {
          opacity: 0;
          animation: fadeIn 0.5s ease forwards 0.2s;
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-root,
          .logo-mark,
          .logo-title,
          .logo-subtitle {
            animation: none !important;
          }
        }
      `}</style>
    </svg>
  );
}