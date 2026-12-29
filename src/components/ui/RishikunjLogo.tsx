import React from "react";

export function RishikunjLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-xl bg-[#0f294a] text-amber-300 flex items-center justify-center shadow-sm border border-[#1a3b66] shrink-0`}
      aria-hidden="true"
    >
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M12 3c-1.8 2.6-3.2 4.6-3.2 6.7a3.2 3.2 0 0 0 6.4 0C15.2 7.6 13.8 5.6 12 3z"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <path d="M4.5 14.5c2 3.8 4.8 5.5 7.5 5.5s5.5-1.7 7.5-5.5H4.5z" />
        <path d="M2.5 14.5h19" />
      </svg>
    </div>
  );
}
