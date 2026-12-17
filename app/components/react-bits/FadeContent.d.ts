import type { ComponentType, ReactNode } from "react";

declare const FadeContent: ComponentType<{
  children: ReactNode;
  effect?: "fade" | "focus" | "develop" | "dissolve" | "mist" | "pixel";
  duration?: number;
  ease?: string;
  threshold?: number;
  stagger?: number;
  initialOpacity?: number;
  className?: string;
}>;

export default FadeContent;
