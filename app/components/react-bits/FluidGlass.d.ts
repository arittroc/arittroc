import type { ComponentType, CSSProperties, ReactNode } from "react";

declare const FluidGlass: ComponentType<{
  text?: string;
  shape?: "torus" | "lens" | "blob" | "pill" | "cube" | "prism" | "diamond";
  size?: number;
  interaction?: "follow" | "drag" | "static";
  refraction?: number;
  dispersion?: number;
  morphOnClick?: boolean;
  maxDevicePixelRatio?: number;
  background?: string;
  textColor?: string;
  color?: string;
  tint?: number;
  style?: CSSProperties;
  children?: ReactNode;
}>;
export default FluidGlass;
