import { COLORS } from "@constants/app.constant";
import type { Variant } from "@components/types/tagvariant";
import type { ElementType, HTMLAttributes, ReactNode } from "react";

export interface TagProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  className?: string;
  unstyled?: boolean;
  variant?: Variant;
  color?: (typeof COLORS)[number] | "neutral";
  isGlow?: boolean;
  children?: ReactNode;
}