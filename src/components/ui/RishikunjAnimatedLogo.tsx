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
  const lineId = `rkLine-${uid}`;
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
          viewBox="0 0 360 116"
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

            {/* Subtle tapering bottom rule */}
            <linearGradient id={lineId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D97706" stopOpacity="0" />
              <stop offset="22%" stopColor="#E98A08" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#F5B52E" stopOpacity="0.95" />
              <stop offset="78%" stopColor="#E98A08" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </linearGradient>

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
            <path
              d="M42 52C28 48 18 52 12 60C22 60 32 58 42 52Z"
              fill={`url(#${goldId})`}
              stroke="#B47212"
              strokeWidth="0.7"
            />
            <path
              d="M42 52C30 42 22 40 16 42C24 46 32 50 42 52Z"
              fill={`url(#${saffronId})`}
            />

            <path
              d="M318 52C332 48 342 52 348 60C338 60 328 58 318 52Z"
              fill={`url(#${goldId})`}
              stroke="#B47212"
              strokeWidth="0.7"
            />
            <path
              d="M318 52C330 42 338 40 344 42C336 46 328 50 318 52Z"
              fill={`url(#${saffronId})`}
            />
          </g>

          {/* Central beveled ornamental bar */}
          <rect
            x="40"
            y="45"
            width="280"
            height="7.5"
            rx="3.75"
            fill={`url(#${barId})`}
            stroke="#FFE29A"
            strokeWidth="1"
            filter={`url(#${shadowId})`}
          />

          {/* Main 3D embossed lettering */}
          <text
            x="180"
            y="89"
            textAnchor="middle"
            fontFamily="'Noto Sans Devanagari', sans-serif"
            fontWeight="900"
            fontSize="49"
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
            <path d="M138 100C122 106 102 104 92 96C104 98 122 98 138 96" />
            <path d="M222 100C238 106 258 104 268 96C256 98 238 98 222 96" />
          </g>

          {/* Delicate tapering golden base rule */}
          <rect
            x="55"
            y="109"
            width="250"
            height="2.2"
            rx="1.1"
            fill={`url(#${lineId})`}
          />
        </svg>
      </div>
    </div>
  );
}
