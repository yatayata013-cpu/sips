export const COLORS = {
  amber: "#D4A853",
  amberLight: "#E8C97A",
  water: "#7EC8E3",
  bg: "#0D0D0D",
  surface: "#1A1A1A",
  text: "#F5F5F5",
  textMuted: "#888888",
} as const;

export const MAP_STYLE = "mapbox://styles/mapbox/dark-v11";

export const TRAIL_LAYER_ID = "sips-trail";
export const TRAIL_SOURCE_ID = "sips-trail-source";

export const HYDRATION_THRESHOLDS = {
  good: 60,
  okay: 40,
} as const;
