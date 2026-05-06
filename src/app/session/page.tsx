"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSessionStore } from "@/stores/sessionStore";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useSnap } from "@/hooks/useSnap";
import { createClient } from "@/lib/supabase/client";
import SessionControls from "@/components/session/SessionControls";
import HydrationScore from "@/components/session/HydrationScore";
import SnapButton from "@/components/session/SnapButton";
import CameraCapture from "@/components/session/CameraCapture";

const MapView = dynamic(() => import("@/components/map/MapView"), {
  ssr: false,
});

export default function SessionPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [snapFeedback, setSnapFeedback] = useState<string | null>(null);

  const trail = useSessionStore((s) => s.trail);
  const snaps = useSessionStore((s) => s.snaps);
  const isTracking = useSessionStore((s) => s.isTracking);
  const session = useSessionStore((s) => s.session);
  const addTrailPoint = useSessionStore((s) => s.addTrailPoint);
  const setTracking = useSessionStore((s) => s.setTracking);
  const setSession = useSessionStore((s) => s.setSession);

  const { captureSnap, isLoading: isSnapping } = useSnap();

  useGeolocation(addTrailPoint, isTracking);

  const handleStart = useCallback(async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("sessions")
      .insert({ user_id: user.id })
      .select()
      .single();

    if (error || !data) {
      console.error("Failed to create session:", error);
      return;
    }

    setSession({
      id: data.id,
      userId: data.user_id,
      startedAt: data.started_at,
      endedAt: null,
      trail: [],
      isActive: true,
    });
    setTracking(true);
  }, [router, setSession, setTracking]);

  const handleStop = useCallback(async () => {
    if (!session) return;

    const supabase = createClient();
    await supabase
      .from("sessions")
      .update({
        ended_at: new Date().toISOString(),
        trail: trail,
        is_active: false,
      })
      .eq("id", session.id);

    setTracking(false);
    router.push(`/session/${session.id}`);
  }, [session, trail, setTracking, router]);

  const handleCapture = useCallback(
    async (base64: string, mimeType: string) => {
      if (!isTracking) return;
      await captureSnap(base64, mimeType);

      const lastSnap = useSessionStore.getState().snaps.at(-1);
      if (lastSnap) {
        const label =
          lastSnap.drinkType === "alcohol"
            ? "🍷 Alcohol"
            : lastSnap.drinkType === "water"
              ? "💧 Water"
              : "Unknown";
        setSnapFeedback(label);
        setTimeout(() => setSnapFeedback(null), 2500);
      }
    },
    [isTracking, captureSnap]
  );

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Map */}
      <div className="absolute inset-0">
        <MapView trail={trail} snaps={snaps} />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 px-6 pt-6 flex items-center justify-between">
        <h1 className="font-display italic text-[#D4A853] text-2xl tracking-[0.3em]">
          sips.
        </h1>
        {isTracking && (
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="text-xs tracking-widest text-[#888888] uppercase">
              Live
            </span>
          </div>
        )}
      </header>

      {/* Snap feedback toast */}
      {snapFeedback && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-[#1A1A1A] border border-white/10 rounded-2xl px-8 py-4 text-lg font-light tracking-widest text-[#F5F5F5] shadow-2xl">
          {snapFeedback}
        </div>
      )}

      {/* Snap loading overlay */}
      {isSnapping && (
        <div className="absolute inset-0 z-20 bg-black/40 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-[#D4A853]/30 border-t-[#D4A853] animate-spin" />
        </div>
      )}

      {/* Bottom panel */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-6 pb-10 pt-20 flex flex-col gap-5">
        {snaps.length > 0 && <HydrationScore />}

        <div className="flex items-center justify-between">
          <SessionControls onStart={handleStart} onStop={handleStop} />
          {isTracking && (
            <SnapButton onClick={() => inputRef.current?.click()} />
          )}
        </div>
      </div>

      {/* Hidden camera input */}
      <CameraCapture inputRef={inputRef} onCapture={handleCapture} />
    </div>
  );
}
