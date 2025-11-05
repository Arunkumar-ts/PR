import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { SortingState, ExpandedState } from "@tanstack/react-table";
import clsx from "clsx";
import { Fragment, useRef, useState, useEffect } from "react";

// Local Imports
import { CollapsibleSearch } from "@components/shared/CollapsibleSearch";
import { TableSortIcon } from "@components/shared/table/TableSortIcon";
import { PaginationSection } from "@components/shared/table/PaginationSection";
import { SelectedRowsActions } from "@components/shared/table/SelectedRowsActions";
import { Table } from "@components/ui/table/Table";
import { THead, TBody, Th, Tr, Td } from "@components/types/tabletags";
import { useBoxSize, useDidUpdate } from "@hooks/index";

import { fuzzyFilter } from "@utils/react-table/fuzzyFilter";
import { SubRowComponent } from "./SubRowComponent";
import { leaveColumns } from "./columns";

import { getLeaveAll } from "@services/leave/leave.service";
import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";
import { getUserAgentBrowser } from "@utils/dom/getUserAgentBrowser";
import { Card, Collapse } from "@components/ui";

const isSafari = getUserAgentBrowser() === "Safari";

export function LeaveTable() {
  const theadRef = useRef<HTMLTableSectionElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { height: theadHeight } = useBoxSize({ ref: theadRef });
  const { width: cardWidth } = useBoxSize({ ref: cardRef });

  const [leaveData, setLeaveData] = useState<LeaveViewModal[]>([]);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<ExpandedState>({});

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getLeaveAll();
        setLeaveData(data);
      } catch (error) {
        console.error("Failed to fetch payroll data", error);
      }
    };

    loadData();
  }, []);

  const table = useReactTable<LeaveViewModal>({
    data: leaveData,
    columns: leaveColumns,
    state: {
      globalFilter,
      sorting,
      expanded: expandedRows,
    },
    filterFns: {
      fuzzy: fuzzyFilter,
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: fuzzyFilter,
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onExpandedChange: (updaterOrValue) =>
      setExpandedRows((prev) =>
        typeof updaterOrValue === "function"
          ? updaterOrValue(prev)
          : updaterOrValue
      ),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => true,
    getPaginationRowModel: getPaginationRowModel(),
  });

  useDidUpdate(() => table.resetRowSelection(), [leaveData.length]);

  return (
    <div>
      {/* Top toolbar with dropdown + search */}
      <div className="table-toolbar mb-2 flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap">
        {/* Search */}
        <div className="flex flex-1 justify-end gap-2">
          <CollapsibleSearch
            placeholder="Search here..."
            value={globalFilter ?? ""}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setGlobalFilter(e.target.value)
            }
          />
        </div>
      </div>

      {/* Table card */}
      <Card className="relative mt-3" ref={cardRef}>
        <div className="table-wrapper min-w-full overflow-x-auto">
          <Table className="w-full text-left rtl:text-right border border-gray-300 dark:border-dark-700 border-collapse">
            <THead ref={theadRef}>
              {table.getHeaderGroups().map((headerGroup) => (
                <Tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Th
                      key={header.id}
                      className="border border-gray-300 dark:border-dark-600 bg-gray-200 font-semibold normal-case text-gray-800 dark:bg-dark-800 dark:text-dark-100"
                    >
                      {header.column.getCanSort() ? (
                        <div
                          className="flex cursor-pointer select-none items-center space-x-3"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <span className="flex-1">
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}
                          </span>
                          <TableSortIcon sorted={header.column.getIsSorted()} />
                        </div>
                      ) : header.isPlaceholder ? null : (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )
                      )}
                    </Th>
                  ))}
                </Tr>
              ))}
            </THead>
            <TBody>
              {table.getRowModel().rows.map((row) => (
                <Fragment key={row.id}>
                  <Tr
                    className={clsx(
                      row.getIsSelected() &&
                        !isSafari &&
                        "row-selected after:pointer-events-none after:absolute after:inset-0 after:z-2 after:h-full after:w-full after:border-3 after:border-transparent after:bg-primary-500/10 ltr:after:border-l-primary-500 rtl:after:border-r-primary-500"
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <Td
                        key={cell.id}
                        className="border border-gray-300 dark:border-dark-600"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </Td>
                    ))}
                  </Tr>
                  {row.getIsExpanded() && (
                    <tr>
                      <td
                        colSpan={row.getVisibleCells().length}
                        className="p-0 border border-t-0 border-gray-300 dark:border-dark-600"
                      >
                        <Collapse in={true} timeout={300} unmountOnExit>
                          <SubRowComponent
                            row={row}
                            cardWidth={cardWidth ?? 2}
                          />
                        </Collapse>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </TBody>
          </Table>
        </div>

        {!!table.getCoreRowModel().rows.length && (
          <div className="p-4 sm:px-5">
            <PaginationSection table={table} />
          </div>
        )}

        <SelectedRowsActions table={table} height={theadHeight} />
      </Card>
    </div>
  );
}
