"use client";

import React, { useId } from "react";

interface RishikunjLoaderProps {
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
  className?: string;
}

/**
 * Unified cream-and-gold medallion loader matching the Rishikunj visual identity:
 * recessed ivory ring, rotating deep-green & gold arc with a golden gleam,
 * delicate inner mandala filigree, and centered animated Rishikunj SVG logo.
 */
export function RishikunjLoader({
  size = "md",
  fullScreen = false,
  className = "",
}: RishikunjLoaderProps) {
  const uid = useId().replace(/:/g, "");

  const sizeClass = {
    sm: "w-20 h-20",
    md: "w-32 h-32",
    lg: "w-44 h-44 sm:w-48 sm:h-48",
  }[size];

  const discGradId = `rkDisc-${uid}`;
  const grooveGradId = `rkGroove-${uid}`;
  const arcGradId = `rkArc-${uid}`;
  const sparkGradId = `rkSpark-${uid}`;
  const saffronGradId = `rkSaffron-${uid}`;
  const goldGradId = `rkGold-${uid}`;
  const flameGradId = `rkFlame-${uid}`;
  const shadowId = `rkShadow-${uid}`;
  const discShadowId = `rkDiscShadow-${uid}`;

  // 16 delicate inner filigree dots/petals around r=78
  const filigreeAngles = Array.from({ length: 24 }, (_, i) => i * 15);
  const leafAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  const content = (
    <div
      role="status"
      aria-label="Loading"
      className={`inline-flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={sizeClass}
      >
        <defs>
          {/* Soft ivory medallion disc */}
          <radialGradient id={discGradId} cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="70%" stopColor="#FAF1DF" />
            <stop offset="100%" stopColor="#F0E0C2" />
          </radialGradient>

          {/* Outer recessed track */}
          <linearGradient id={grooveGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8EEDB" />
            <stop offset="50%" stopColor="#EFE1C6" />
            <stop offset="100%" stopColor="#FBF5E8" />
          </linearGradient>

          {/* Deep forest-green to royal-gold rotating arc */}
          <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1B5E3A" />
            <stop offset="48%" stopColor="#216A43" />
            <stop offset="78%" stopColor="#8E9B3B" />
            <stop offset="100%" stopColor="#E6B840" />
          </linearGradient>

          {/* Bright golden gleam */}
          <radialGradient id={sparkGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#FFE89C" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F5B52E" stopOpacity="0" />
          </radialGradient>

          {/* Rishikunj saffron */}
          <linearGradient id={saffronGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="45%" stopColor="#EA7500" />
            <stop offset="100%" stopColor="#C65308" />
          </linearGradient>

          {/* Royal gold */}
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE7A0" />
            <stop offset="45%" stopColor="#F5B52E" />
            <stop offset="100%" stopColor="#C88418" />
          </linearGradient>

          {/* Flame */}
          <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#FFF7AE" />
          </linearGradient>

          <filter id={discShadowId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="6"
              floodColor="#8A6B32"
              floodOpacity="0.16"
            />
          </filter>

          <filter id={shadowId} x="-20%" y="-30%" width="140%" height="160%">
            <feDropShadow
              dx="0"
              dy="1.5"
              stdDeviation="1.4"
              floodColor="#B45309"
              floodOpacity="0.2"
            />
          </filter>
        </defs>

        {/* Outer soft cream medallion base */}
        <circle
          cx="130"
          cy="130"
          r="118"
          fill={`url(#${grooveGradId})`}
          stroke="#E5D2AE"
          strokeWidth="1.2"
          filter={`url(#${discShadowId})`}
        />

        {/* Subtle outer recessed groove */}
        <circle
          cx="130"
          cy="130"
          r="109"
          fill="none"
          stroke="#DFC9A1"
          strokeWidth="1"
          strokeOpacity="0.7"
        />

        {/* Inner raised ivory disc */}
        <circle
          cx="130"
          cy="130"
          r="98"
          fill={`url(#${discGradId})`}
          stroke="#E3CEA4"
          strokeWidth="1.2"
        />

        {/* Delicate golden mandala rings */}
        <circle
          cx="130"
          cy="130"
          r="89"
          fill="none"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.1"
          strokeOpacity="0.75"
        />
        <circle
          cx="130"
          cy="130"
          r="76"
          fill="none"
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />

        {/* Subtle golden filigree scallops & leaves inside the mandala ring */}
        <g opacity="0.72">
          {filigreeAngles.map((deg) => (
            <path
              key={`sc-${deg}`}
              d="M126 53.5 Q130 47.5 134 53.5"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1"
              fill="none"
              transform={`rotate(${deg} 130 130)`}
            />
          ))}
          {leafAngles.map((deg) => (
            <path
              key={`lf-${deg}`}
              d="M130 42 C132 45.5 132 49 130 52 C128 49 128 45.5 130 42Z"
              fill={`url(#${goldGradId})`}
              transform={`rotate(${deg} 130 130)`}
            />
          ))}
        </g>

        {/* Subtle dotted ring in the outer track */}
        <circle
          cx="130"
          cy="130"
          r="104"
          fill="none"
          stroke="#C89B4B"
          strokeWidth="1.2"
          strokeDasharray="1.5 9"
          strokeOpacity="0.45"
        />

        {/* Rotating glossy green-to-gold arc + golden spark */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 130 130"
            to="360 130 130"
            dur="1.65s"
            repeatCount="indefinite"
          />
          <circle
            cx="130"
            cy="130"
            r="113"
            fill="none"
            stroke={`url(#${arcGradId})`}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeDasharray="415 300"
          />
          {/* Subtle top highlight along the arc */}
          <circle
            cx="130"
            cy="130"
            r="114.5"
            fill="none"
            stroke="#FFF7D6"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeOpacity="0.45"
            strokeDasharray="340 380"
          />
          {/* Golden gleam spark at arc tip */}
          <circle cx="243" cy="130" r="10" fill={`url(#${sparkGradId})`} />
        </g>

        {/* Centered Rishikunj Logo */}
        <g transform="translate(49, 95) scale(0.162)">
          {/* Lotus Petals under Flame */}
          <g
            fill={`url(#${goldGradId})`}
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

          {/* Gentle flame animation */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -4; 0 0"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <path
              d="M500 32 C526 70, 542 104, 532 136 C524 158, 512 168, 500 168 C488 168, 476 158, 468 136 C458 104, 474 70, 500 32 Z"
              fill={`url(#${saffronGradId})`}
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
            fill={`url(#${saffronGradId})`}
            stroke="#8A4200"
            strokeWidth="2"
          />

          {/* Left & Right Leaf Tips (outline only) */}
          <g
            fill="none"
            stroke={`url(#${goldGradId})`}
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
            fill={`url(#${saffronGradId})`}
            stroke="#7E3500"
            strokeWidth="3.5"
            paintOrder="stroke fill"
            filter={`url(#${shadowId})`}
          >
            ऋषिकुञ्ज
          </text>
        </g>
      </svg>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FFF9ED]/90 backdrop-blur-md">
        {content}
      </div>
    );
  }

  return content;
}
