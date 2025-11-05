// Types
import type { Table ,Row } from "@tanstack/react-table";


export interface SelectedRowsActionsProps<T> {
  table: Table<T>;
  height?: number;
}

export interface PaginationSectionProps<T> {
  table: Table<T>;
}

export interface TableCellProps<T> {
  getValue: () => string | number;
  table: Table<T>;
  row: Row<T>;
  highlight?: boolean;
}