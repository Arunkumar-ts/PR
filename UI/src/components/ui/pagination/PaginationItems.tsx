import React from "react";
import { usePaginationContext } from "./Pagination.context";
import { PaginationControl } from "./PaginationControl";
import { PaginationDots } from "./PaginationDots";

// ----------------------------------------------------------------------

function PaginationItems(): React.ReactElement {
  const ctx = usePaginationContext();

  const items = ctx.range.map((page, index) => {
    if (page === "dots") {
      return <PaginationDots key={`dots-${index}`} />;
    }

    return (
      <PaginationControl
        key={`page-${page}`}
        active={page === ctx.active}
        aria-current={page === ctx.active ? "page" : undefined}
        onClick={() => ctx.onChange(page)}
        disabled={ctx.disabled}
        {...ctx.getItemProps?.(page)}
      >
        {page}
      </PaginationControl>
    );
  });

  return <>{items}</>;
}

PaginationItems.displayName = "PaginationItems";

export { PaginationItems };