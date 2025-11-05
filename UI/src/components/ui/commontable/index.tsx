import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getExpandedRowModel,
  flexRender,
  type SortingState,
  type ExpandedState,
} from "@tanstack/react-table";
import { useState, Fragment, useRef, useEffect } from "react";
import clsx from "clsx";
import { Collapse } from "@components/ui";

import { TableSortIcon } from "@components/shared/table/TableSortIcon";
import { THead, TBody, Tr, Th, Td } from "@components/types/tabletags";
import { Table } from "@components/ui/commontable/Table";
import { PaginationSection } from "@components/shared/table/PaginationSection";
import { SelectedRowsActions } from "@components/shared/table/SelectedRowsActions";
import { Card, Input } from "@components/ui";
import { useBoxSize } from "@hooks/index";
import { fuzzyFilter } from "@utils/react-table/fuzzyFilter";
import { getUserAgentBrowser } from "@utils/dom/getUserAgentBrowser";
import type { CommonTableViewmodel } from "@viewmodel/common/common-table.viewmodel";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
const isSafari = getUserAgentBrowser() === "Safari";


export function CommonTable<T extends object>({
  data,
  columns,
  SubComponent,
  onSelectedRow,
  resetSignal
}: CommonTableViewmodel<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<ExpandedState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const theadRef = useRef<HTMLTableSectionElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { height: theadHeight } = useBoxSize({ ref: theadRef });
  const { width: cardWidth } = useBoxSize({ ref: cardRef });

  const table = useReactTable({
    data,
    columns: [...columns],
    state: {
      sorting,
      globalFilter,
      expanded: expandedRows,
    },
    filterFns: {
      fuzzy: fuzzyFilter,
    },
    globalFilterFn: fuzzyFilter,
    enableRowSelection: true,
    onExpandedChange: (value) =>
      setExpandedRows((prev) =>
        typeof value === "function" ? value(prev) : value
      ),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: SubComponent ? getExpandedRowModel() : undefined,
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    enableSortingRemoval: false,
    getRowCanExpand: () => SubComponent ? true : false,
    onGlobalFilterChange: setGlobalFilter,
  });

  useEffect(() => {
    if (resetSignal !== undefined) {
      table.resetRowSelection();
    }
  }, [resetSignal])


  return (
    <>
      {/* Search */}
      <div className="mb-2 flex justify-end">
        <Input
          classNames={{
            input: "h-9 rounded-full text-sm",
          }}
          prefix={<MagnifyingGlassIcon className="size-5" />}
          className="w-full sm:w-[250px]"
          placeholder="Search here..."
          value={globalFilter ?? ""}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setGlobalFilter(e.target.value)
          }
        />
      </div>

      {/* Table Card */}
      <Card ref={cardRef} className=" mt-3 overflow-hidden">
        <div className="overflow-x-auto table-wrapper min-w-full">

          <Table className="w-full text-left rtl:text-right ">
            <THead ref={theadRef}>
              {table.getHeaderGroups().map((headerGroup) => (
                <Tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Th
                      key={header.id}
                      className="bg-gray-200 font-semibold uppercase text-gray-800 dark:bg-dark-800 dark:text-dark-100 first:ltr:rounded-tl-lg last:ltr:rounded-tr-lg first:rtl:rounded-tr-lg last:rtl:rounded-tl-lg"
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
                      ) : (
                        !header.isPlaceholder &&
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
              {table.getRowModel().rows.length === 0 ? (
                <Tr>
                  <td
                    colSpan={table.getAllColumns().length}
                    className="py-4 text-center text-gray-500 dark:text-dark-300"
                  >
                    No records found
                  </td>
                </Tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <Fragment key={row.id}>
                    <Tr
                      className={clsx(
                        "relative border-y border-transparent border-b-gray-200 dark:border-b-dark-500",
                        row.getIsSelected() &&
                        !isSafari &&
                        "row-selected after:pointer-events-none after:absolute after:inset-0 after:z-2 after:h-full after:w-full after:border-3 after:border-transparent after:bg-primary-500/10 ltr:after:border-l-primary-500 rtl:after:border-r-primary-500",
                        row.getIsExpanded() && "border-dashed"
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <Td key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </Td>
                      ))}
                    </Tr>

                    {row.getIsExpanded() && SubComponent && (
                      <tr>
                        <td
                          colSpan={row.getVisibleCells().length}
                          className="p-0 border border-t-0 border-gray-300 dark:border-dark-600"
                        >
                          <Collapse in={true} timeout={300} >
                            <SubComponent
                              row={row}
                              cardWidth={cardWidth ?? 2}
                            />
                          </Collapse>
                        </td>
                      </tr>
                    )}

                  </Fragment>
                ))
              )}
            </TBody>
          </Table>
        </div>

        {table.getRowModel().rows.length > 0 && (
          <div className="p-4 sm:px-5">
            <PaginationSection table={table} />
          </div>
        )}

        {/*SelectAll component */}
        {onSelectedRow && <SelectedRowsActions table={table} height={theadHeight} onSelectedRow={onSelectedRow} />}
      </Card>
    </>
  );
}
