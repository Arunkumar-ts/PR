// Import Dependencies
import { forwardRef } from "react";
import type { HTMLAttributes, ElementType, ReactNode } from "react";
import clsx from "clsx";

// ----------------------------------------------------------------------

interface TableProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  children?: ReactNode;
  className?: string;
  hoverable?: boolean;
  zebra?: boolean;
  dense?: boolean;
  sticky?: boolean;
}

// ----------------------------------------------------------------------

const Table = forwardRef<HTMLElement, TableProps>((props, ref) => {
  const {
    children,
    component: Component = "table",
    className,
    hoverable,
    zebra,
    dense,
    sticky,
    ...rest
  } = props;

  return (
    <Component
      className={clsx(
        "table",
        hoverable && "is-hoverable",
        zebra && "is-zebra",
        dense && "is-dense",
        sticky && "is-sticky",
        className,
      )}
      ref={ref}
      {...rest}
    >
      {children}
    </Component>
  );
});

Table.displayName = "Table";

export { Table };