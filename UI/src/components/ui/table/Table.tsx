// Import Dependencies
import { forwardRef } from "react";

import clsx from "clsx";
import type { TableProps } from "@components/types/tableprops";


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