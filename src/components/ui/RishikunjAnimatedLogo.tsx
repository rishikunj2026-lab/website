"use client";

import React, { useState } from "react";

/**
 * 3D-animated vector SVG wordmark for Rishikunj.
 * Performs a smooth 360-degree 3D Y-axis rotation on hover or click.
 */
export function RishikunjAnimatedLogo({
  className = "h-13 w-44 sm:h-15 sm:w-52",
}: {
  className?: string;
}) {
  const [spinning, setSpinning] = useState(false);

  const triggerSpin = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 1100);
  };

  return (
    <div
      className={`logo-3d-stage relative flex items-center justify-center ${className}`}
      onClick={triggerSpin}
    >
      {/* Subtle warm golden radial glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 inset-y-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,181,46,0.18),transparent_70%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div
        className={`logo-3d-card relative w-full h-full flex items-center justify-center ${
          spinning ? "is-spinning" : ""
        }`}
      >
        <svg
          viewBox="0 0 360 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="ऋषिकुञ्ज"
          className="w-full h-full drop-shadow-[0_3px_8px_rgba(233,138,8,0.25)]"
        >
          <defs>
            <linearGradient id="rkGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#F5B52E" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="rkSaffron" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="55%" stopColor="#C2410C" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
            <linearGradient id="rkFlame" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>

          {/* Sacred Flame Above Lotus */}
          <path
            d="M180 4C185 13 190 19 190 25C190 31 185.5 35 180 35C174.5 35 170 31 170 25C170 19 175 13 180 4Z"
            fill="url(#rkFlame)"
            stroke="#B45309"
            strokeWidth="1"
          />
          <path
            d="M180 13C182.5 18 184.5 21 184.5 24.5C184.5 27.5 182.5 30 180 30C177.5 30 175.5 27.5 175.5 24.5C175.5 21 177.5 18 180 13Z"
            fill="#FEF9C3"
          />

          {/* Golden Lotus Petals */}
          <path
            d="M180 28C184 34 185 40 180 45C175 40 176 34 180 28Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.9"
          />
          <path
            d="M178 44C170 40 165 34 166 28C172 30 177 36 178 44Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.9"
          />
          <path
            d="M182 44C190 40 195 34 194 28C188 30 183 36 182 44Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.9"
          />
          <path
            d="M176 45C166 44 159 39 158 33C165 34 172 39 176 45Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.9"
          />
          <path
            d="M184 45C194 44 201 39 202 33C195 34 188 39 184 45Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.9"
          />

          {/* Top Decorative Filigree Flourishes */}
          <path
            d="M148 34C132 24 114 26 104 35C116 32 132 34 148 38"
            stroke="url(#rkGold)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M212 34C228 24 246 26 256 35C244 32 228 34 212 38"
            stroke="url(#rkGold)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Left & Right Floral Leaves */}
          <path
            d="M42 52C28 48 18 52 12 60C22 60 32 58 42 52Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.8"
          />
          <path
            d="M42 52C30 42 22 40 16 42C24 46 32 50 42 52Z"
            fill="url(#rkSaffron)"
          />
          <path
            d="M318 52C332 48 342 52 348 60C338 60 328 58 318 52Z"
            fill="url(#rkGold)"
            stroke="#92400E"
            strokeWidth="0.8"
          />
          <path
            d="M318 52C330 42 338 40 344 42C336 46 328 50 318 52Z"
            fill="url(#rkSaffron)"
          />

          {/* Shirorekha (Top Horizontal Bar) */}
          <rect
            x="40"
            y="45"
            width="280"
            height="7"
            rx="3.5"
            fill="url(#rkSaffron)"
            stroke="url(#rkGold)"
            strokeWidth="1.4"
          />

          {/* Crisp Vector Devanagari Wordmark: ऋषिकुञ्ज */}
          <text
            x="180"
            y="88"
            textAnchor="middle"
            fontFamily="'Noto Sans Devanagari', sans-serif"
            fontWeight="800"
            fontSize="48"
            fill="url(#rkSaffron)"
            stroke="url(#rkGold)"
            strokeWidth="1.6"
            paintOrder="stroke fill"
            letterSpacing="1"
          >
            ऋषिकुञ्ज
          </text>

          {/* Bottom Decorative Swirls */}
          <path
            d="M138 100C122 106 102 104 92 96C104 98 122 98 138 96"
            stroke="url(#rkGold)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M222 100C238 106 258 104 268 96C256 98 238 98 222 96"
            stroke="url(#rkGold)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
