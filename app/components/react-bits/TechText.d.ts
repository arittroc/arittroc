import type { ComponentType } from "react";

declare const TechText: ComponentType<{
  text: string;
  fontSize?: number | "inherit";
  fontWeight?: number;
  letterSpacing?: number;
  align?: "left" | "center" | "right";
}>;

export default TechText;
