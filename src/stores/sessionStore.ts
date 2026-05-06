"use client";

import { create } from "zustand";
import { Session, Snap, TrailPoint } from "@/types";

interface SessionStore {
  session: Session | null;
  trail: TrailPoint[];
  snaps: Snap[];
  isTracking: boolean;

  setSession: (session: Session | null) => void;
  setTracking: (v: boolean) => void;
  addTrailPoint: (point: TrailPoint) => void;
  addSnap: (snap: Snap) => void;
  reset: () => void;
}

const initialState = {
  session: null,
  trail: [],
  snaps: [],
  isTracking: false,
};

export const useSessionStore = create<SessionStore>((set) => ({
  ...initialState,

  setSession: (session) => set({ session }),
  setTracking: (isTracking) => set({ isTracking }),
  addTrailPoint: (point) =>
    set((state) => ({ trail: [...state.trail, point] })),
  addSnap: (snap) => set((state) => ({ snaps: [...state.snaps, snap] })),
  reset: () => set(initialState),
}));
