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

          {/* Golden decorative petals */}
          <g fill={`url(#${goldGradId})`} stroke="#C17A13" strokeWidth="0.7">
            <path d="M180 28C184 34 185 40 180 45C175 40 176 34 180 28Z" />
            <path d="M178 44C170 40 165 34 166 28C172 30 177 36 178 44Z" />
            <path d="M182 44C190 40 195 34 194 28C188 30 183 36 182 44Z" />
            <path d="M176 45C166 44 159 39 158 33C165 34 172 39 176 45Z" />
            <path d="M184 45C194 44 201 39 202 33C195 34 188 39 184 45Z" />
          </g>

          {/* Upper ornaments */}
          <g stroke={`url(#${goldGradId})`} strokeWidth="2" strokeLinecap="round">
            <path d="M148 34C132 24 114 26 104 35C116 32 132 34 148 38" />
            <path d="M212 34C228 24 246 26 256 35C244 32 228 34 212 38" />
          </g>

          {/* Side floral details */}
          <g>
            <g transform="translate(18, 0)">
              <path
                d="M48 49C34 45 24 49 18 57C28 57 38 55 48 49Z"
                fill={`url(#${goldGradId})`}
                stroke="#D48A16"
                strokeWidth="0.7"
              />
              <path
                d="M48 49C36 39 28 37 22 39C30 43 38 47 48 49Z"
                fill={`url(#${saffronGradId})`}
              />
            </g>
            <g transform="translate(-18, 0)">
              <path
                d="M312 49C326 45 336 49 342 57C332 57 322 55 312 49Z"
                fill={`url(#${goldGradId})`}
                stroke="#D48A16"
                strokeWidth="0.7"
              />
              <path
                d="M312 49C324 39 332 37 338 39C330 43 322 47 312 49Z"
                fill={`url(#${saffronGradId})`}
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
            fill={`url(#${saffronGradId})`}
            stroke="#E8B34D"
            strokeWidth="1.1"
          />

          {/* Main 3D embossed lettering */}
          <text
            x="180"
            y="81"
            textAnchor="middle"
            fontFamily="'Noto Sans Devanagari', sans-serif"
            fontWeight="900"
            fontSize="52"
            fill={`url(#${saffronGradId})`}
            stroke="#FFE6A8"
            strokeWidth="1.2"
            paintOrder="stroke fill"
            letterSpacing="0.5"
            filter={`url(#${shadowId})`}
          >
            ऋषिकुञ्ज
          </text>

          {/* Bottom ornaments */}
          <g stroke={`url(#${goldGradId})`} strokeWidth="1.8" strokeLinecap="round">
            <path d="M138 100C122 106 102 104 92 96C104 98 122 98 138 96" />
            <path d="M222 100C238 106 258 104 268 96C256 98 238 98 222 96" />
          </g>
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
