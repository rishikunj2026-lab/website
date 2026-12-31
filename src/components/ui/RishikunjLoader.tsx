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
        <g transform="translate(49, 102) scale(0.45)">
          {/* Gentle flame animation */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -2; 0 0"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <path
              d="M180 4C185 13 190 19 190 25C190 31 185.5 35 180 35C174.5 35 170 31 170 25C170 19 175 13 180 4Z"
              fill={`url(#${flameGradId})`}
              stroke="#D97706"
              strokeWidth="0.9"
            />
            <path
              d="M180 13C182.5 18 184.5 21 184.5 24.5C184.5 27.5 182.5 30 180 30C177.5 30 175.5 27.5 175.5 24.5C175.5 21 177.5 18 180 13Z"
              fill="#FFFCE5"
            />
          </g>

          {/* Lotus petals */}
          <g fill={`url(#${goldGradId})`} stroke="#B47B19" strokeWidth="0.65">
            <path d="M180 28 C185 34 185 40 180 45 C175 40 175 34 180 28Z" />
            <path d="M178 44 C169 40 164 34 166 28 C173 31 177 37 178 44Z" />
            <path d="M182 44 C191 40 196 34 194 28 C187 31 183 37 182 44Z" />
            <path d="M176 45 C166 45 160 40 158 34 C166 35 172 40 176 45Z" />
            <path d="M184 45 C194 45 200 40 202 34 C194 35 188 40 184 45Z" />
          </g>

          {/* Separate side leaves */}
          <g fill={`url(#${goldGradId})`} stroke="#B47B19" strokeWidth="0.65">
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
            fill={`url(#${saffronGradId})`}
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
            fill={`url(#${saffronGradId})`}
            stroke="#FFE7B2"
            strokeWidth="1"
            strokeLinejoin="round"
            paintOrder="stroke fill"
            letterSpacing="0.2"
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
