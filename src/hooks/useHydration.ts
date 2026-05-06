"use client";

import { useSessionStore } from "@/stores/sessionStore";
import { HYDRATION_THRESHOLDS } from "@/lib/constants";
import { HydrationStatus, HydrationLabel } from "@/types";

export function useHydration(): HydrationStatus {
  const snaps = useSessionStore((state) => state.snaps);

  const alcoholCount = snaps.filter((s) => s.drinkType === "alcohol").length;
  const waterCount = snaps.filter((s) => s.drinkType === "water").length;

  const score =
    snaps.length === 0
      ? 50
      : (waterCount / snaps.length) * 100;

  const label: HydrationLabel =
    score >= HYDRATION_THRESHOLDS.good
      ? "Good Sips"
      : score >= HYDRATION_THRESHOLDS.okay
      ? "Stay Hydrated"
      : "Hydrate More";

  return { alcoholCount, waterCount, score, label };
}
