"use client";

interface SessionControlsProps {
  onStart: () => Promise<void>;
  onStop: () => Promise<void>;
}

import { useSessionStore } from "@/stores/sessionStore";
import { useState } from "react";

export default function SessionControls({
  onStart,
  onStop,
}: SessionControlsProps) {
  const isTracking = useSessionStore((s) => s.isTracking);
  const [isLoading, setIsLoading] = useState(false);

  async function handleStart() {
    setIsLoading(true);
    try {
      await onStart();
    } finally {
      setIsLoading(false);
    }
  }

  async function handleStop() {
    setIsLoading(true);
    try {
      await onStop();
    } finally {
      setIsLoading(false);
    }
  }

  if (!isTracking) {
    return (
      <button
        onClick={handleStart}
        disabled={isLoading}
        className="bg-[#D4A853] text-[#0D0D0D] px-12 py-4 rounded-full text-base font-light tracking-[0.25em] transition-all duration-200 hover:bg-[#E8C97A] active:scale-95 disabled:opacity-50 focus:outline-none"
      >
        {isLoading ? "Starting..." : "Start Sips"}
      </button>
    );
  }

  return (
    <button
      onClick={handleStop}
      disabled={isLoading}
      className="border border-red-500/60 text-red-400 px-8 py-3 rounded-full text-sm font-light tracking-[0.2em] transition-all duration-200 hover:bg-red-500/10 active:scale-95 disabled:opacity-50 focus:outline-none"
    >
      {isLoading ? "Ending..." : "End Sips"}
    </button>
  );
}
