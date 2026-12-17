import type { ComponentType } from "react";

declare const SwarmCursor: ComponentType<{
  count?: number;
  size?: number;
  color?: string;
  accentColor?: string;
  spread?: number;
  swirl?: number;
  dpr?: number;
  maxFps?: number;
  clickEffect?: "burst" | "pulse" | "none";
  idle?: "gather" | "roam" | "hide";
  targets?: string;
}>;

export default SwarmCursor;
