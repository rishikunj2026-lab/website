"use client";

import React, { useId } from "react";

interface RishikunjLoaderProps {
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
  className?: string;
}

/**
 * Custom Rishikunj SVG loader featuring sun rays, lotus, flame, wordmark,
 * and animated loading dots.
 */
export function RishikunjLoader({
  size = "md",
  fullScreen = false,
  className = "",
}: RishikunjLoaderProps) {
  const uid = useId().replace(/:/g, "");
  const goldId = `rk-loader-gold-${uid}`;
  const wordId = `rk-loader-word-${uid}`;

  const sizeClass = {
    sm: "w-28 h-10",
    md: "w-56 h-20",
    lg: "w-72 h-24 sm:w-88 sm:h-30",
  }[size];

  const content = (
    <div
      role="status"
      aria-label="Loading"
      className={`inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1044 360"
        fill="none"
        role="img"
        aria-label="ऋषिकुञ्ज"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id={goldId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFD050" />
            <stop offset="1" stopColor="#D4861F" />
          </linearGradient>
          <linearGradient
            id={wordId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="150"
            x2="0"
            y2="315"
          >
            <stop offset="0" stopColor="#F58A24" />
            <stop offset="1" stopColor="#C9430F" />
          </linearGradient>
        </defs>

        {/* Sun arcs */}
        <g fill="none" stroke="#F2B53C" strokeWidth="10" strokeLinecap="round">
          <path d="M320,165 C345,110 400,68 468,58" />
          <path d="M550,58 C618,68 670,110 693,165" />
        </g>

        {/* Sun rays */}
        <g stroke="#F5C24A" strokeWidth="6" strokeLinecap="round">
          <line x1="227" y1="137" x2="287" y2="154" />
          <line x1="247" y1="97" x2="300" y2="130" />
          <line x1="275" y1="63" x2="333" y2="108" />
          <line x1="323" y1="50" x2="353" y2="88" />
          <line x1="348" y1="37" x2="372" y2="73" />
          <line x1="386" y1="23" x2="403" y2="56" />
          <line x1="632" y1="23" x2="616" y2="58" />
          <line x1="689" y1="22" x2="646" y2="74" />
          <line x1="685" y1="69" x2="664" y2="89" />
          <line x1="739" y1="61" x2="697" y2="97" />
          <line x1="767" y1="97" x2="699" y2="128" />
          <line x1="781" y1="138" x2="712" y2="155" />
        </g>

        {/* Left leaves */}
        <g fill={`url(#${goldId})`} stroke="#C98520" strokeWidth="2">
          <path d="M52,146 C110,143 150,180 170,222 C125,225 78,195 52,146Z" />
          <path d="M143,149 C163,165 168,190 163,212 C145,195 138,172 143,149Z" />
          <path d="M38,257 C70,222 130,215 177,233 C140,265 85,275 38,257Z" />
        </g>

        {/* Right leaves */}
        <g fill={`url(#${goldId})`} stroke="#C98520" strokeWidth="2">
          <path d="M966,142 C908,142 870,180 854,222 C900,222 948,195 966,142Z" />
          <path d="M876,150 C857,166 850,190 856,212 C873,196 881,173 876,150Z" />
          <path d="M982,261 C950,224 895,215 848,232 C885,265 935,277 982,261Z" />
        </g>

        {/* Leaf veins */}
        <g fill="none" stroke="#FFF1C4" strokeWidth="3" strokeLinecap="round">
          <path d="M67,254 Q115,232 170,233" />
          <path d="M953,256 Q905,232 854,232" />
        </g>

        {/* Flame */}
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 0 -3; 0 0"
            dur="2.2s"
            repeatCount="indefinite"
          />
          <path
            fill={`url(#${goldId})`}
            d="M509,18 C518,45 545,62 545,90 C545,112 529,124 509,124 C489,124 474,112 474,90 C474,62 501,45 509,18Z"
          />
          <path
            fill="#FFF1B8"
            d="M509,62 C514,78 524,87 524,101 C524,112 517,118 509,118 C501,118 495,112 495,101 C495,87 505,78 509,62Z"
          />
        </g>

        {/* Lotus */}
        <g fill={`url(#${goldId})`} stroke="#B9761A" strokeWidth="2.5">
          <path d="M504,171 C468,170 438,148 428,122 C460,125 493,142 504,171Z" />
          <path d="M514,171 C550,170 580,150 590,124 C558,126 525,142 514,171Z" />
          <path d="M506,171 C478,158 460,135 458,112 C485,120 503,143 506,171Z" />
          <path d="M512,171 C540,158 558,136 561,113 C534,121 515,143 512,171Z" />
          <path d="M509,108 C524,130 525,152 509,172 C493,152 494,130 509,108Z" />
        </g>

        {/* Loading dots */}
        <g fill="#E8741C">
          <circle cx="199" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-1.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="256.5" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-1.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="314.1" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-1s" repeatCount="indefinite" />
          </circle>
          <circle cx="371.6" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.9s" repeatCount="indefinite" />
          </circle>
          <circle cx="429.2" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="486.7" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.7s" repeatCount="indefinite" />
          </circle>
          <circle cx="544.3" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.6s" repeatCount="indefinite" />
          </circle>
          <circle cx="601.8" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="659.4" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="716.9" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.3s" repeatCount="indefinite" />
          </circle>
          <circle cx="774.5" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="832" cy="340" r="9">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" begin="-0.1s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Name: ऋषिकुञ्ज */}
        <path
          fill={`url(#${wordId})`}
          fillRule="evenodd"
          stroke="#FFF4D6"
          strokeWidth="7"
          strokeLinejoin="round"
          paintOrder="stroke"
          d="
            M190,186 190,198 192,199 246,199 258,199 259,200 259,223 258,224 257,223 250,216 242,212
            236,210 228,210 220,210 216,212 206,218 204,221 214,234 216,234 223,229 230,228 237,229
            244,234 243,236 225,248 206,260 205,261 222,277 256,249 258,249 259,250 259,279 260,281
            282,280 282,243 295,236 296,236 303,240 302,243 298,245 294,250 291,254 290,258 290,262
            290,266 292,271 295,274 299,278 304,280 312,282 320,282 328,281 335,276 329,262 323,265
            316,266 312,265 310,261 311,258 314,254 323,250 328,245 326,238 324,234 317,231 312,227
            312,226 316,221 320,216 320,212 318,207 299,207 297,208 294,216 282,222 281,222 281,200
            282,199 348,199 349,200 349,278 350,278 372,278 373,278 372,273 372,221 372,200 373,199
            392,199 393,200 393,234 396,243 400,248 404,252 412,257 424,260 436,260 444,257 449,254
            450,254 451,255 451,276 452,277 475,278 476,276 475,200 476,199 544,199 546,200 546,216
            544,218 542,216 540,211 538,209 530,207 516,208 507,212 500,218 496,226 494,233 495,242
            498,250 504,257 510,261 524,265 534,264 539,263 544,260 545,261 545,273 536,277 532,280
            532,282 535,289 539,293 549,290 556,290 558,292 558,296 556,298 554,300 551,302 545,303
            537,302 532,300 522,294 512,285 498,295 501,301 514,312 528,318 541,320 552,320 564,316
            571,312 576,307 578,302 580,296 578,286 576,282 568,275 568,234 571,230 576,226 580,225
            584,225 588,226 590,229 592,234 592,238 588,244 582,247 575,248 576,254 578,264 590,263
            601,258 605,256 610,250 613,245 614,241 614,230 613,224 610,218 606,214 598,209 588,207
            577,208 574,209 569,212 568,210 568,200 570,198 650,199 796,198 798,200 798,208 796,210
            750,210 749,224 750,224 752,225 758,228 761,232 763,237 763,241 761,244 758,247 756,249
            750,249 744,248 738,244 734,240 731,234 729,226 729,209 722,210 707,215 706,216 706,218
            705,220 692,219 687,213 682,209 672,206 663,206 656,208 648,212 648,216 652,228 654,229
            658,228 666,227 670,229 673,232 674,236 674,240 672,244 668,247 665,249 655,248 650,246
            645,241 638,230 637,230 627,237 623,241 622,243 630,254 640,262 646,264 656,267 665,268
            678,264 686,258 693,250 695,243 696,238 696,237 700,238 710,237 718,250 726,260 734,264
            742,268 749,269 756,269 764,267 770,264 778,258 782,253 784,249 786,241 784,234 780,227
            781,226 797,226 798,227 798,277 814,283 822,283 822,200 824,199 840,199 841,198 840,182
            489,182 456,182 454,180 454,179 463,177 452,165 444,159 434,153 416,145 364,145 360,148
            352,154 347,162 346,172 348,181 344,182 198,182 191,183Z M544,224 546,225 545,240 540,244
            536,246 530,248 524,246 520,242 518,239 518,234 520,230 522,228 528,224 534,224 542,225Z
            M418,213 443,237 442,240 438,242 429,243 425,242 420,238 418,235 417,232 417,214Z M424,199
            450,199 451,200 451,229 450,230 448,229 423,201Z M371,171 373,166 378,162 382,160 392,159
            402,160 418,166 440,179 442,181 441,182 374,182 372,180Z"
        />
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
