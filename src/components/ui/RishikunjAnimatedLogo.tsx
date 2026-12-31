"use client";

import React, { useId } from "react";

/**
 * Custom vector SVG emblem for Rishikunj with gentle animated flame.
 */
export function RishikunjAnimatedLogo({
  className = "h-12 w-40 sm:h-14 sm:w-48 lg:h-16 lg:w-52",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const saffronId = `rk-saffron-${uid}`;
  const goldId = `rk-gold-${uid}`;
  const barId = `rk-bar-${uid}`;
  const shadowId = `rk-shadow-${uid}`;
  const flameAuraId = `rk-flame-aura-${uid}`;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:scale-[1.02]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1000 430"
          fill="none"
          role="img"
          aria-label="ऋषिकुञ्ज"
          className="w-full h-full"
        >
          <defs>
            {/* Saffron / Gold Gradients */}
            <linearGradient id={saffronId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFB31A" />
              <stop offset="55%" stopColor="#F27A00" />
              <stop offset="100%" stopColor="#C95600" />
            </linearGradient>

            <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE18A" />
              <stop offset="50%" stopColor="#DDA026" />
              <stop offset="100%" stopColor="#9A6108" />
            </linearGradient>

            <linearGradient id={barId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFD466" />
              <stop offset="45%" stopColor="#EE7A00" />
              <stop offset="100%" stopColor="#A84700" />
            </linearGradient>

            <filter id={shadowId} x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="4"
                floodColor="#6B2B00"
                floodOpacity="0.28"
              />
            </filter>

            {/* Subtle, tight flame aura */}
            <filter
              id={flameAuraId}
              x="-35%"
              y="-35%"
              width="170%"
              height="170%"
            >
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="1 0 0 0 0.95  0 0.65 0 0 0.35  0 0 0 0 0  0 0 0 0.42 0"
                result="aura"
              />
              <feMerge>
                <feMergeNode in="aura" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Lotus Petals under Flame */}
          <g
            fill={`url(#${goldId})`}
            stroke="#7D4B04"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M500 198 C484 170, 486 144, 500 128 C514 144, 516 170, 500 198 Z" />
            <path d="M492 200 C464 180, 456 156, 466 138 C482 148, 492 170, 492 200 Z" />
            <path d="M508 200 C536 180, 544 156, 534 138 C518 148, 508 170, 508 200 Z" />
            <path d="M484 202 C446 192, 428 174, 434 156 C455 162, 474 178, 484 202 Z" />
            <path d="M516 202 C554 192, 572 174, 566 156 C545 162, 526 178, 516 202 Z" />
          </g>

          {/* Flame with subtle tight aura & gentle animation */}
          <g filter={`url(#${flameAuraId})`}>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -4; 0 0"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <path
              d="M500 32 C526 70, 542 104, 532 136 C524 158, 512 168, 500 168 C488 168, 476 158, 468 136 C458 104, 474 70, 500 32 Z"
              fill={`url(#${saffronId})`}
              stroke="#9A4500"
              strokeWidth="2.5"
            />
            <path
              d="M500 72 C513 96, 518 118, 512 136 C508 146, 504 150, 500 150 C496 150, 492 146, 488 136 C482 118, 487 96, 500 72 Z"
              fill="#FFF7D6"
            />
          </g>

          {/* Horizontal Bar */}
          <rect
            x="228"
            y="198"
            width="544"
            height="18"
            rx="9"
            fill={`url(#${barId})`}
            stroke="#8A4200"
            strokeWidth="2"
            filter={`url(#${shadowId})`}
          />

          {/* Left & Right Leaf Tips (outline only) */}
          <g
            fill="none"
            stroke={`url(#${goldId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M228 207 C192 182, 158 178, 134 188 C162 198, 192 205, 228 207 Z" />
            <path d="M228 207 C192 232, 158 236, 134 226 C162 216, 192 209, 228 207 Z" />
            <path d="M772 207 C808 182, 842 178, 866 188 C838 198, 808 205, 772 207 Z" />
            <path d="M772 207 C808 232, 842 236, 866 226 C838 216, 808 209, 772 207 Z" />
          </g>

          {/* Devanagari Title */}
          <text
            x="500"
            y="344"
            textAnchor="middle"
            fontFamily="'Noto Sans Devanagari', 'Kohinoor Devanagari', 'Aparajita', 'Mangal', sans-serif"
            fontWeight="800"
            fontSize="138"
            letterSpacing="2"
            fill={`url(#${saffronId})`}
            stroke="#7E3500"
            strokeWidth="3.5"
            paintOrder="stroke fill"
            filter={`url(#${shadowId})`}
          >
            ऋषिकुञ्ज
          </text>
        </svg>
      </div>
    </div>
  );
}
