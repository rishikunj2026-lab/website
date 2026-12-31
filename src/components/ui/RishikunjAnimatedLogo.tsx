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
  const saffronId = `rkSaffron-${uid}`;
  const barId = `rkBar-${uid}`;
  const goldId = `rkGold-${uid}`;
  const flameId = `rkFlame-${uid}`;
  const haloId = `rkHalo-${uid}`;
  const shadowId = `rkShadow-${uid}`;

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
            {/* Rich 3D saffron-amber lettering gradient */}
            <linearGradient id={saffronId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFB830" />
              <stop offset="40%" stopColor="#F07D05" />
              <stop offset="85%" stopColor="#D95B04" />
              <stop offset="100%" stopColor="#B84304" />
            </linearGradient>

            {/* Embossed top bar gradient */}
            <linearGradient id={barId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFC75A" />
              <stop offset="45%" stopColor="#EB7600" />
              <stop offset="100%" stopColor="#B94B06" />
            </linearGradient>

            {/* Royal gold ornaments */}
            <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF0B8" />
              <stop offset="48%" stopColor="#F5B52E" />
              <stop offset="100%" stopColor="#BD7A10" />
            </linearGradient>

            {/* Flame */}
            <linearGradient id={flameId} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#EA6A08" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#FFF9C4" />
            </linearGradient>

            {/* Warm flame aura */}
            <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD873" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#F5B52E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F5B52E" stopOpacity="0" />
            </radialGradient>

            {/* Dimensional bevel shadow */}
            <filter id={shadowId} x="-15%" y="-25%" width="130%" height="160%">
              <feDropShadow
                dx="0"
                dy="1.6"
                stdDeviation="1.1"
                floodColor="#7C2D12"
                floodOpacity="0.28"
              />
            </filter>
          </defs>

          {/* Soft golden halo behind the flame */}
          <circle cx="180" cy="22" r="22" fill={`url(#${haloId})`} />

          {/* Gentle flame animation */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -1.2; 0 0"
              dur="2.2s"
              repeatCount="indefinite"
            />

            <path
              d="M180 4C185.5 13 190 19 190 25C190 31 185.5 35 180 35C174.5 35 170 31 170 25C170 19 174.5 13 180 4Z"
              fill={`url(#${flameId})`}
              stroke="#B45309"
              strokeWidth="0.9"
            >
              <animate
                attributeName="opacity"
                values="1;0.9;1"
                dur="2.2s"
                repeatCount="indefinite"
              />
            </path>

            <path
              d="M180 13C182.6 18 184.5 21 184.5 24.5C184.5 27.6 182.5 30 180 30C177.5 30 175.5 27.6 175.5 24.5C175.5 21 177.4 18 180 13Z"
              fill="#FFFDF0"
            />
          </g>

          {/* Golden 5-petal lotus crown */}
          <g fill={`url(#${goldId})`} stroke="#A16207" strokeWidth="0.75">
            <path d="M180 28C184 34 185 40 180 45C175 40 176 34 180 28Z" />
            <path d="M178 44C170 40 165 34 166 28C172 30 177 36 178 44Z" />
            <path d="M182 44C190 40 195 34 194 28C188 30 183 36 182 44Z" />
            <path d="M176 45C166 44 159 39 158 33C165 34 172 39 176 45Z" />
            <path d="M184 45C194 44 201 39 202 33C195 34 188 39 184 45Z" />
          </g>

          {/* Upper crescent ornaments */}
          <g stroke={`url(#${goldId})`} strokeWidth="2.1" strokeLinecap="round">
            <path d="M148 34C132 24 114 26 104 35C116 32 132 34 148 38" />
            <path d="M212 34C228 24 246 26 256 35C244 32 228 34 212 38" />
          </g>

          {/* Side floral leaf details */}
          <g>
            <g transform="translate(18, 0)">
              <path
                d="M48 49C34 45 24 49 18 57C28 57 38 55 48 49Z"
                fill={`url(#${goldId})`}
                stroke="#B47212"
                strokeWidth="0.7"
              />
              <path
                d="M48 49C36 39 28 37 22 39C30 43 38 47 48 49Z"
                fill={`url(#${saffronId})`}
              />
            </g>

            <g transform="translate(-18, 0)">
              <path
                d="M312 49C326 45 336 49 342 57C332 57 322 55 312 49Z"
                fill={`url(#${goldId})`}
                stroke="#B47212"
                strokeWidth="0.7"
              />
              <path
                d="M312 49C324 39 332 37 338 39C330 43 322 47 312 49Z"
                fill={`url(#${saffronId})`}
              />
            </g>
          </g>

          {/* Short beveled upper bar aligned with Devanagari shirorekha */}
          <rect
            x="66"
            y="47"
            width="228"
            height="6"
            rx="3"
            fill={`url(#${barId})`}
            stroke="#FFE29A"
            strokeWidth="1"
            filter={`url(#${shadowId})`}
          />

          {/* Main 3D embossed lettering rendered over bar so 'ि' matra arches cleanly above */}
          <text
            x="180"
            y="81"
            textAnchor="middle"
            fontFamily="'Noto Sans Devanagari', sans-serif"
            fontWeight="900"
            fontSize="52"
            fill={`url(#${saffronId})`}
            stroke="#FFE6A8"
            strokeWidth="1.2"
            paintOrder="stroke fill"
            letterSpacing="0.5"
            filter={`url(#${shadowId})`}
          >
            ऋषिकुञ्ज
          </text>

          {/* Bottom crescent ornaments */}
          <g stroke={`url(#${goldId})`} strokeWidth="1.9" strokeLinecap="round">
            <path d="M138 98C122 104 102 102 92 94C104 96 122 96 138 94" />
            <path d="M222 98C238 104 258 102 268 94C256 96 238 96 222 94" />
          </g>
        </svg>
      </div>
    </div>
  );
}
