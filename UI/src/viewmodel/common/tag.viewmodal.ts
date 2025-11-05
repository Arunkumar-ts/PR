import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { COLORS } from "@constants/app.constant";
type Variant = "filled" | "outlined" | "soft";

export interface TagViewModal extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  className?: string;
  unstyled?: boolean;
  variant?: Variant;
  color?: (typeof COLORS)[number] | "neutral";
  isGlow?: boolean;
  children?: ReactNode;
}