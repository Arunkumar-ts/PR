import type { HTMLAttributes, ElementType, ReactNode, JSX } from "react";


export interface CreateTableTagComponentProps {
  className: string;
  component: keyof JSX.IntrinsicElements;
}

export interface TableComponentProps<T extends ElementType = ElementType>
  extends HTMLAttributes<HTMLElement> {
  component?: T;
  className?: string;
  children?: ReactNode;
}