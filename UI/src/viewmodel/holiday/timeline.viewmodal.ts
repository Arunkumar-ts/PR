import type { COLORS } from "@constants/app.constant";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";


export interface TimelineViewModal extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtext?: string;
  backgroundColor?: string;
  textColor?: string;
  time?: string | number;
  point?: ReactNode;
  color?: (typeof COLORS)[number] | "neutral";
  variant?: "filled" | "outlined";
  className?: string;
  classNames?: {
    root?: string;
    point?: string;
    contentWrapper?: string;
    title?: string;
    time?: string;
    content?: string;
  };
  isPing?: boolean;
  isTimeNeed: boolean;
  pointSize?: string;
  lineWidth?: string;
  lineSpace?: string;
  displayName?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id: string;
  content: string;
  
}
