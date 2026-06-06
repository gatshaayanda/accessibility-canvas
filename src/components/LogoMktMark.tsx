"use client";

import type React from "react";
import { useId, useMemo } from "react";

type Props = React.SVGProps<SVGSVGElement>;

export default function LogoMktMark(props: Props) {
  const id = useId().replace(/:/g, "");

  const ids = useMemo(() => {
    return {
      gradId: `mark-grad-${id}`,
      glowId: `mark-glow-${id}`,
      sweepId: `mark-sweep-${id}`,
      sweepMaskId: `mark-sweep-mask-${id}`,
    };
  }, [id]);

  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Application mark"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      className={`mark-core ${props.className || ""}`}
    >
      <defs>
        {/* Calm brand gradient (muted gold / sand) */}
        <linearGradient id={ids.gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b7ad8a" />
          <stop offset="50%" stopColor="#9c8f62" />
          <stop offset="100%" stopColor="#7f744d" />
        </linearGradient>

        {/* Soft ambient glow */}
        <radialGradient id={ids.glowId} cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="40%" stopColor="rgba(220,210,180,0.35)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>

        {/* Subtle highlight sweep */}
        <linearGradient id={ids.sweepId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.35)">
            <animate
              attributeName="offset"
              values="-1; 2"
              dur="10s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        <mask id={ids.sweepMaskId}>
          <rect width="64" height="64" fill={`url(#${ids.sweepId})`} />
        </mask>
      </defs>

      {/* Background calm depth layer */}
      <path
        d="M32 10c8.8 0 16 7.2 16 16.2 0 12-13.5 24.3-16 26.6-2.5-2.3-16-14.6-16-26.6C16 17.2 23.2 10 32 10Z"
        fill="rgba(0,0,0,0.05)"
        transform="translate(0 1)"
      />

      {/* Ambient glow */}
      <path
        d="M32 4c12.2 0 22 9.9 22 22.2 0 16.8-18.8 34.1-22 37-3.2-2.9-22-20.2-22-37C10 13.9 19.8 4 32 4Z"
        fill={`url(#${ids.glowId})`}
        opacity="0.75"
      />

      {/* Main mark */}
      <path
        d="M32 10c8.8 0 16 7.2 16 16.2 0 12-13.5 24.3-16 26.6-2.5-2.3-16-14.6-16-26.6C16 17.2 23.2 10 32 10Z"
        fill={`url(#${ids.gradId})`}
      />

      {/* Soft sweep highlight */}
      <path
        d="M32 10c8.8 0 16 7.2 16 16.2 0 12-13.5 24.3-16 26.6-2.5-2.3-16-14.6-16-26.6C16 17.2 23.2 10 32 10Z"
        fill={`url(#${ids.sweepId})`}
        mask={`url(#${ids.sweepMaskId})`}
        opacity="0.18"
      />

      {/* Edge definition */}
      <path
        d="M32 10c8.8 0 16 7.2 16 16.2 0 12-13.5 24.3-16 26.6-2.5-2.3-16-14.6-16-26.6C16 17.2 23.2 10 32 10Z"
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1"
      />

      {/* Check / accessibility tick (kept but calmer) */}
      <path
        d="M25.5 32.5l4 4.2L39.5 27"
        fill="none"
        stroke="rgba(20,18,16,0.75)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <style jsx>{`
        @keyframes gentlePulse {
          0%,
          100% {
            transform: scale(1);
            filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.08));
          }
          50% {
            transform: scale(1.015);
            filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.12));
          }
        }

        .mark-core {
          animation: gentlePulse 6s cubic-bezier(0.45, 0, 0.25, 1) infinite;
          transform-origin: center;
          transition: transform 0.3s ease, filter 0.3s ease;
        }

        .mark-core:hover {
          transform: scale(1.03);
        }

        @media (prefers-reduced-motion: reduce) {
          .mark-core {
            animation: none !important;
          }
        }
      `}</style>
    </svg>
  );
}