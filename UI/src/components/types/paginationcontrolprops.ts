
import type { ElementType, ReactNode } from "react";

export interface PaginationControlProps extends React.ComponentPropsWithoutRef<"button"> {
  component?: ElementType;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}