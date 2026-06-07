import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fafaf8",
        }}
      >
        <svg
          width="512"
          height="512"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Primary brand gradient (accessible warm neutral gold) */}
            <linearGradient id="primary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a4976a" />
              <stop offset="50%" stopColor="#887337" />
              <stop offset="100%" stopColor="#6f5d2b" />
            </linearGradient>

            {/* Soft background halo for depth */}
            <radialGradient id="halo" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#fffdf8" />
              <stop offset="100%" stopColor="#e6ddc6" />
            </radialGradient>
          </defs>

          {/* Background */}
          <rect width="512" height="512" rx="120" fill="#fafaf8" />

          {/* Soft depth circle */}
          <circle cx="256" cy="256" r="172" fill="url(#halo)" />

          {/* Main symbol (accessibility + clarity mark) */}
          <path
            d="M256 92c73 0 132 59 132 132 0 100-110 204-132 224-22-20-132-124-132-224 0-73 59-132 132-132Z"
            fill="url(#primary)"
            stroke="#fffdf8"
            strokeWidth="12"
          />

          {/* Checkmark (clarity / accessibility confirmation) */}
          <path
            d="M206 262l34 35 67-78"
            fill="none"
            stroke="#1f1a14"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}