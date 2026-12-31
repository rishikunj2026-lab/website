"use client";

import React, { useId } from "react";

/**
 * Custom 3D-beveled vector SVG wordmark for Rishikunj with gentle flame glow animation.
 */
export function RishikunjAnimatedLogo({
  className = "h-12 w-40 sm:h-14 sm:w-48 lg:h-16 lg:w-52",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const saffronId = `rk-saffron-${uid}`;
  const goldId = `rk-gold-${uid}`;
  const flameId = `rk-flame-${uid}`;
  const haloId = `rk-halo-${uid}`;
  const shadowId = `rk-shadow-${uid}`;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Subtle warm golden radial glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 inset-y-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,181,46,0.16),transparent_70%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:scale-[1.02]">
        <svg
          viewBox="0 0 360 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="ऋषिकुञ्ज"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id={saffronId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFBE45" />
              <stop offset="45%" stopColor="#F08008" />
              <stop offset="100%" stopColor="#B94705" />
            </linearGradient>

            <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF1BD" />
              <stop offset="50%" stopColor="#EFB83D" />
              <stop offset="100%" stopColor="#B87913" />
            </linearGradient>

            <linearGradient id={flameId} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#E96708" />
              <stop offset="55%" stopColor="#FFC43D" />
              <stop offset="100%" stopColor="#FFFBE2" />
            </linearGradient>

            <radialGradient id={haloId}>
              <stop offset="0%" stopColor="#F8C65A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F8C65A" stopOpacity="0" />
            </radialGradient>

            <filter id={shadowId} x="-20%" y="-30%" width="140%" height="170%">
              <feDropShadow
                dx="0"
                dy="1.4"
                stdDeviation="1.2"
                floodColor="#71320B"
                floodOpacity="0.24"
              />
            </filter>
          </defs>

          {/* Soft central glow */}
          <circle cx="180" cy="23" r="27" fill={`url(#${haloId})`} />

          {/* Diya flame */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -1.2; 0 0"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <path
              d="M180 4
                 C185 12 190 19 190 25
                 C190 31 185.5 35 180 35
                 C174.5 35 170 31 170 25
                 C170 19 175 12 180 4Z"
              fill={`url(#${flameId})`}
              stroke="#B45309"
              strokeWidth="0.8"
            >
              <animate
                attributeName="opacity"
                values="1;0.9;1"
                dur="2.2s"
                repeatCount="indefinite"
              />
            </path>

            <path
              d="M180 13
                 C182.8 18 184.5 21.5 184.5 25
                 C184.5 28 182.5 30.5 180 30.5
                 C177.5 30.5 175.5 28 175.5 25
                 C175.5 21.5 177.2 18 180 13Z"
              fill="#FFFEED"
            />
          </g>

          {/* Lotus petals */}
          <g fill={`url(#${goldId})`} stroke="#B47B19" strokeWidth="0.65">
            <path d="M180 28 C185 34 185 40 180 45 C175 40 175 34 180 28Z" />
            <path d="M178 44 C169 40 164 34 166 28 C173 31 177 37 178 44Z" />
            <path d="M182 44 C191 40 196 34 194 28 C187 31 183 37 182 44Z" />
            <path d="M176 45 C166 45 160 40 158 34 C166 35 172 40 176 45Z" />
            <path d="M184 45 C194 45 200 40 202 34 C194 35 188 40 184 45Z" />
          </g>

          {/* Separate side leaves */}
          <g fill={`url(#${goldId})`} stroke="#B47B19" strokeWidth="0.65">
            <path d="M66 49 C52 44 39 47 32 55 C44 56 56 54 66 49Z" />
            <path d="M294 49 C308 44 321 47 328 55 C316 56 304 54 294 49Z" />
          </g>

          {/* Main decorative divider */}
          <rect
            x="66"
            y="47"
            width="228"
            height="6"
            rx="3"
            fill={`url(#${saffronId})`}
            stroke="#FFE2A0"
            strokeWidth="0.8"
            filter={`url(#${shadowId})`}
          />

          {/* Brand name */}
          <text
            x="180"
            y="82"
            textAnchor="middle"
            fontFamily="'Noto Sans Devanagari', sans-serif"
            fontWeight="900"
            fontSize="52"
            fill={`url(#${saffronId})`}
            stroke="#FFE7B2"
            strokeWidth="1"
            strokeLinejoin="round"
            paintOrder="stroke fill"
            letterSpacing="0.2"
            filter={`url(#${shadowId})`}
          >
            ऋषिकुञ्ज
          </text>
        </svg>
      </div>
    </div>
  );
}
