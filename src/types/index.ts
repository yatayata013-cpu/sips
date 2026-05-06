export type DrinkType = "alcohol" | "water" | "unknown";

export interface TrailPoint {
  lat: number;
  lng: number;
  ts: number;
}

export interface Snap {
  id: string;
  sessionId: string;
  drinkType: DrinkType;
  lat: number;
  lng: number;
  snappedAt: string;
}

export interface Session {
  id: string;
  userId: string;
  startedAt: string;
  endedAt: string | null;
  trail: TrailPoint[];
  isActive: boolean;
}

export type HydrationLabel = "Good Sips" | "Stay Hydrated" | "Hydrate More";

export interface HydrationStatus {
  alcoholCount: number;
  waterCount: number;
  score: number;
  label: HydrationLabel;
}
