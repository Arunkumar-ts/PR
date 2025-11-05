import { ArrowUturnLeftIcon, ArrowPathIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import type { SelectedRowsActions } from "../../types/Action";
import { Button, GhostSpinner } from "../../ui";


export function SelectedRowsActions({
  table,
  height,
  onSelectedRow,
}: SelectedRowsActions) {
  const [loading, setLoading] = useState(false);
  const selectedRows = table.getSelectedRowModel().rows;

  const onRegenerate = () => {
    if (selectedRows.length > 0) {
      setLoading(true);

      setTimeout(() => {
        const originalData = selectedRows.map((row) => row.original);
        const employeeIds = originalData.map((item) => item["employeeId"]);
        onSelectedRow?.(employeeIds);
        setLoading(false);
      }, 1000);
    }
  };

  if (!table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()) {
    return null;
  }

  return (
    <div
      className="absolute top-0 w-full rounded-t-lg bg-gray-800 text-gray-100 dark:bg-dark-100 dark:text-dark-900"
      style={{ height }}
    >
      <div className="flex h-full items-center justify-between rounded-t-lg px-4 sm:px-5">
        <p className="font-medium">
          <span>{selectedRows.length} Selected</span>
          <span className="max-sm:hidden">
            {" "}
            from {table.getCoreRowModel().rows.length}
          </span>
        </p>

        <div className="flex space-x-1.5">
          {/* Re-generate Button */}
          <Button
            onClick={onRegenerate}
            className="w-7 space-x-1.5 rounded-full px-3 py-1.5 text-xs-plus sm:w-auto sm:rounded-sm"
            color="primary"
            disabled={loading || selectedRows.length <= 0}
          >
            {loading ? (
              <div className="flex size-4 items-center justify-center">
                <GhostSpinner
                  className="size-3.5 shrink-0 border-2"
                  variant="soft"
                />
              </div>
            ) : (
              <ArrowPathIcon className="size-4 shrink-0" />
            )}
            <span className="max-sm:hidden">Re-generate</span>
          </Button>

          {/* Cancel Button */}
          <Button
            onClick={() => table.resetRowSelection()}
            className="w-7 space-x-1.5 rounded-full px-3 py-1.5 text-xs-plus sm:w-auto sm:rounded-sm"
          >
            <ArrowUturnLeftIcon className="size-3.5 shrink-0" />
            <span className="max-sm:hidden">Cancel</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
