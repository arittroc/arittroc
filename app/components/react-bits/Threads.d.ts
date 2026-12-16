import type { ComponentType } from "react";

declare const Threads: ComponentType<{
  color?: string | number[];
  accentColor?: string | number[];
  lineCount?: number;
  thickness?: number;
  softness?: number;
  speed?: number;
  amplitude?: number;
  distance?: number;
  angle?: number;
  opacity?: number;
  parting?: number;
  fade?: number;
  enableMouseInteraction?: boolean;
}>;
export default Threads;
