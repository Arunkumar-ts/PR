import { Highlight } from "@components/shared/Highlight";
import { ensureString } from "@utils/ensureString";
import type { Table } from "@tanstack/react-table";
import { Button } from "@components/ui/button";
import { ChevronUpIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import { Avatar } from "@components/ui/avatar";
import type{ BasicCellProps } from "@components/types/basiccellprops"

export function IdCell<T>({ getValue, row, table }: { getValue: () => string | number; row: any; table: Table<T> }) {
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

export function NameCell<T>({ getValue, table }: BasicCellProps<T>) {
  const name = getValue();
  const query = ensureString(table.getState().globalFilter);

  return (
    <div className="flex items-center space-x-4 ">
      <Avatar
        size={9}
        name={String(name)}
        initialColor="auto"
        src={String(name)}
        classNames={{ initial: "text-xs-plus" }}
      />
      <span className="font-medium text-gray-800 dark:text-dark-100">
        <Highlight query={query}>{name}</Highlight>
      </span>
    </div>
  );
}

// Leave Type Cell
export function LeaveTypeCell<T>({ getValue, table }: BasicCellProps<T>) {
  const query = ensureString(table.getState().globalFilter);
  return (
    <span className="text-sm">
      <Highlight query={query}>{getValue()}</Highlight>
    </span>
  );
}

// Days Cell
export function DaysCell<T>({ getValue }: BasicCellProps<T>) {
  return <span className="text-sm">{getValue()}</span>;
}

export function AppliedOnCell<T>({ getValue }: BasicCellProps<T>) {
  const date = new Date(getValue() as string);
  return <span>{date.toLocaleDateString()}</span>;
}

// Status Cell
export function LeaveStatusCell<T>({ getValue }: BasicCellProps<T>) {
  const status = getValue();
  const color =
    status === "approved"
      ? "text-green-600"
      : status === "rejected"
      ? "text-red-600"
      : "text-yellow-600";

  return <span className={color}>{status}</span>;
}


