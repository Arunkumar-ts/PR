import { Highlight } from "@components/shared/Highlight";
import { ensureString } from "@utils/ensureString";
import type { Table } from "@tanstack/react-table";
import { Button } from "@components/ui/button";
import { Avatar } from "@components/ui/avatar";
import { ChevronUpIcon } from "@heroicons/react/24/solid"; 
import clsx from "clsx";

interface BasicCellProps<T> {
  getValue: () => string | number;
  table: Table<T>;
  row?: any; // Add row as an optional prop for components that need it
}

// ID Cell (Employee ID)
export function IdCell<T>({ getValue, row,  table }: { getValue: () => string | number; row: any; table: Table<T> }) {
  const query = ensureString(table.getState().globalFilter);

  return (
    <div className="-mx-2 flex items-center space-x-2">
       {row.getCanExpand() && (
        <Button
          isIcon
          className="size-5"
          variant="flat"
          onClick={row.getToggleExpandedHandler()}
        >
          <ChevronUpIcon
            className={clsx(
              "size-4 transition-transform",
              row.getIsExpanded() ? "rotate-0" : "rotate-180"
            )}
          />
        </Button>
      )}
       <span>
        <Highlight query={query}>{getValue()}</Highlight>
      </span>
    </div>
  );
}


// Name Cell (Employee Name)
export function NameCell<T>({ getValue, table , row}: BasicCellProps<T>) {
  const { employeeName = "", email = "" } = row.original;
  const query = table.getState()?.globalFilter ?? "";

  return (
    <div className="flex items-center space-x-4">
      <Avatar
        size={9}
        name={employeeName}
        classNames={{ initial: "text-xs-plus" }}
      />
      <div className="flex flex-col">
        <span className="font-bold">
          <Highlight query={query}>{getValue()}</Highlight>
        </span>
        <span className="text-sm text-gray-500">{email}</span>
      </div>
    </div>
  );
}
// Salary Cell (Employee Salary)
export function SalaryCell<T>({ getValue }: BasicCellProps<T>) {
  return (
    <div className="text-right">
      <span className="font-semibold text-gray-800 dark:text-dark-100">
        {getValue().toLocaleString("en-IN", {
          style: "currency",
          currency: "INR",
        })}
      </span>
    </div>
  );
}
