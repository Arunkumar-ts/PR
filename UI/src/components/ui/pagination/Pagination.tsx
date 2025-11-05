import clsx from "clsx";

// Local Imports
import { PaginationProvider } from "./Pagination.context";
import { usePagination } from "./usePagination";
import type { PaginationViewModel } from "../../../viewmodel/common/pagination.viewmodal";
import { createPaginationEventHandler } from "@components/ui/pagination/CreatePaginationEventHandler";
export function Pagination(props: PaginationViewModel) {
  const {
    total,
    value,
    defaultValue,
    onChange,
    disabled,
    getItemProps,
    className,
    classNames = {},
    siblings = 1,
    boundaries = 1,
    children,
    onNextPage,
    onPreviousPage,
    onFirstPage,
    onLastPage,
  } = props;

  const { range, setPage, next, previous, active, first, last } = usePagination(
    {
      page: value,
      initialPage: defaultValue,
      onChange,
      total,
      siblings,
      boundaries,
    },
  );

  const handleNextPage = createPaginationEventHandler(onNextPage, next);
  const handlePreviousPage = createPaginationEventHandler(onPreviousPage, previous);
  const handleFirstPage = createPaginationEventHandler(onFirstPage, first);
  const handleLastPage = createPaginationEventHandler(onLastPage, last);

  if (total <= 0) {
    return null;
  }

  return (
    <PaginationProvider
      value={{
        total,
        range: range.map(item => typeof item === "string" ? "dots" : item),
        active,
        disabled,
        classNames,
        onChange: setPage,
        onNext: handleNextPage,
        onPrevious: handlePreviousPage,
        onFirst: handleFirstPage,
        onLast: handleLastPage,
        getItemProps,
      }}
    >
      <div
        className={clsx(
          "pagination hide-scrollbar max-w-full overflow-x-auto",
          className,
          classNames?.root,
        )}
      >
        {children}
      </div>
    </PaginationProvider>
  );
}


