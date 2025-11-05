import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
} from "@components/ui/pagination";
import type { CommonPaginationViewModal } from "../../../viewmodel/common/pagination.viewmodal";

export function PaginationRounded(props: CommonPaginationViewModal) {
  const { pageIndex, pageSize ,totalCount, OnChange} = props;
  const totalPage = Math.ceil(totalCount/pageSize);
  return (
    <div className="max-w-xl">
      <Pagination
        total={totalPage}
        defaultValue={pageIndex}
        onChange={(page) => OnChange?.(page)}

        classNames={{
          root: "rounded-full",
          control: "h-9 min-w-[2.25rem] px-2 rounded-full",
        }}
      >
        <PaginationPrevious />
        <PaginationItems />
        <PaginationNext />
      </Pagination>
    </div>
  );
}
