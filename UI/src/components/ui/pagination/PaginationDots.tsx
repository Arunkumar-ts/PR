// Import Dependencies
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";

// Local Imports
import { usePaginationContext } from "./Pagination.context";
import type { PaginationDotsViewModal } from "@viewmodel/common/pagination.viewmodal";

// ----------------------------------------------------------------------

const PaginationDots = ({ icon }: PaginationDotsViewModal) => {
  const Icon = icon || EllipsisHorizontalIcon;
  const ctx = usePaginationContext() as any;

  return (
    <div
      className={clsx(
        "pagination-control pagination-control-icon",
        ctx.classNames?.control,
        ctx.classNames?.controlIcon,
      )}
    >
      <Icon className={clsx("pagination-icon", ctx.classNames?.icon)} />
    </div>
  );
};



export { PaginationDots };
