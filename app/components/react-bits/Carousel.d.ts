import type { ComponentType, ReactNode } from "react";

declare const Carousel: ComponentType<{
  items: ReactNode[];
  baseWidth?: number | string;
  aspectRatio?: number;
  effect?: "tilt" | "slide" | "scale" | "fade" | "cube";
  indicator?: "dots" | "bars" | "counter" | "none";
  arrows?: boolean;
  frame?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  draggable?: boolean;
  radius?: number;
  peek?: number;
  gap?: number;
  theme?: "dark" | "light";
  className?: string;
  onChange?: (index: number) => void;
}>;
export default Carousel;
