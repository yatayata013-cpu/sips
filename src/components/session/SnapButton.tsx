"use client";

import React from "react";

interface SnapButtonProps {
  onClick: () => void;
}

export default function SnapButton({ onClick }: SnapButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Take a snap"
      className="flex items-center justify-center w-14 h-14 rounded-full bg-[#1A1A1A] border border-[#D4A853]/30 text-[#D4A853] transition-colors duration-200 hover:bg-[#D4A853]/10 hover:border-[#D4A853]/60 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]/50"
    >
      {/* Camera icon */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Camera body */}
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        {/* Lens */}
        <circle cx="12" cy="13" r="4" />
      </svg>
    </button>
  );
}
