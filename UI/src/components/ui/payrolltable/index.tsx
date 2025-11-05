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
import { Fragment, useRef, useState, useEffect } from "react";
import clsx from "clsx";

import { Collapse } from "@components/ui";
import { CollapsibleSearch } from "@components/shared/CollapsibleSearch";
import { TableSortIcon } from "@components/shared/table/TableSortIcon";
import { PaginationSection } from "@components/shared/table/PaginationSection";
import { SelectedRowsActions } from "@components/shared/table/SelectedRowsActions";
import { Table } from "@components/ui/payrolltable/Table";
import {
  THead,
  TBody,
  Th,
  Tr,
  Td,
} from "@components/ui/payrolltable/TableTags";
import { Card } from "@components/ui";
import { useBoxSize, useDidUpdate } from "@hooks/index";
import { getUserAgentBrowser } from "@utils/dom/getUserAgentBrowser";
import { fuzzyFilter } from "@utils/react-table/fuzzyFilter";
import { useSkipper } from "@utils/react-table/useSkipper";
import { getall } from "@services/payslip.service.ts";
import { payrollColumns } from "./columns";
import { SubComponent } from "./subcomponent";
import type { Payslip } from "@viewmodel/payroll/payslip.viewmodel";
import type { PayrollTableRequest } from "@viewmodel/requests/payroll/payslip.request.viewmodel";

// ----- Constants -----
const isSafari = getUserAgentBrowser() === "Safari";

export const PayrollTable = ({
  startDate,
  onSelectedEmployees,
  resetSignal,
}: PayrollTableRequest) => {
  // ----- States -----
  const [leaveData, setLeaveData] = useState<Payslip[]>([]);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<ExpandedState>({});
  const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper();

  const theadRef = useRef<HTMLTableSectionElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { height: theadHeight } = useBoxSize({ ref: theadRef });
  const { width: cardWidth } = useBoxSize({ ref: cardRef });

  // ----- API CALL -----
  useEffect(() => {
    if (resetSignal !== undefined) {
      table.resetRowSelection();
    }

    const loadData = async () => {
      if (!startDate) {
        setLeaveData([]);
        return;
      }

      try {
        const data = await getall(startDate);
        setLeaveData(data);
      } catch (error) {
        console.error("Failed to fetch payroll data", error);
      }
    };

    loadData();
  }, [startDate, resetSignal]);

  // ----- Table Config -----
  const table = useReactTable<Payslip>({
    data: leaveData,
    columns: payrollColumns,
    state: {
      globalFilter,
      sorting,
      expanded: expandedRows,
    },
    meta: {
      selectedrows: (employeeIds: number[]) => {
        if (typeof skipAutoResetPageIndex === "function") {
          skipAutoResetPageIndex();
        }
        onSelectedEmployees(employeeIds);
      },
    },
    filterFns: {
      fuzzy: fuzzyFilter,
    },
    globalFilterFn: fuzzyFilter,
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onExpandedChange: (value) =>
      setExpandedRows((prev) =>
        typeof value === "function" ? value(prev) : value
      ),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => true,
    getPaginationRowModel: getPaginationRowModel(),
    autoResetPageIndex:
      typeof autoResetPageIndex === "boolean" ? autoResetPageIndex : true,
  });

  // ----- Side Effects -----
  useDidUpdate(() => table.resetRowSelection(), [leaveData.length]);

  // ----- Render -----
  return (
    <div>
      {/* Toolbar */}
      <div className="table-toolbar mb-2 flex flex-wrap items-center justify-end gap-2">
        <CollapsibleSearch
          placeholder="Search here..."
          value={globalFilter ?? ""}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setGlobalFilter(e.target.value)
          }
        />
      </div>

      {/* Table */}
      <Card className="relative mt-3" ref={cardRef}>
        <div className="table-wrapper min-w-full overflow-x-auto">
          <Table hoverable className="w-full text-left rtl:text-right">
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
                    className="py-4 text-center text-gray-500 dark:text-dark-300"
                    colSpan={table.getAllColumns().length}
                  >
                    <div className="flex justify-center items-center h-full w-full">
                      No records found
                    </div>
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
                        row.getIsExpanded() && "border-dashed",
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <Td
                          key={cell.id}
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

        {/* Pagination */}
        {!!table.getCoreRowModel().rows.length && (
          <div className="p-4 sm:px-5">
            <PaginationSection table={table} />
          </div>
        )}

        <SelectedRowsActions table={table} height={theadHeight} />
      </Card>
    </div>
  );
};
