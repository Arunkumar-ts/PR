import type { ReactNode, CSSProperties, HTMLAttributes } from "react";
import { manualLeavebgcolors } from "@pages/leave/Leave.Enum";
import { COLORS } from "@constants/app.constant";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  value?: number;
  showRail?: boolean;
  isActive?: boolean;
  isIndeterminate?: boolean;
  unstyled?: boolean;
  color?: (typeof COLORS)[number] | string;
  variant?: "default" | "soft";
  className?: string;
  classNames?: {
    root?: string;
    bar?: string;
  };
  animationDuration?: string;
  style?: CSSProperties;
  rootStyle?: CSSProperties;
  rootProps?: React.HTMLAttributes<HTMLDivElement>;
  manualLeaveType?: keyof typeof manualLeavebgcolors;
}
