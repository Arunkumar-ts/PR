
import type { HTMLAttributes, ElementType, ReactNode } from 'react';

export interface TableProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  children?: ReactNode;
  className?: string;
  hoverable?: boolean;
  zebra?: boolean;
  dense?: boolean;
  sticky?: boolean;
}