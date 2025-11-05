// Types
import type { Table ,Row } from "@tanstack/react-table";

export interface SelectedRowsActions {
  table: Table<any>;
  height?: number;
  onSelectedRow?: (employeeIds: number[]) => void;
}

export interface PaginationSection<T> {
  table: Table<T>;
}

export interface TableCell<T> {
  getValue: () => string | number;
  table: Table<T>;
  row: Row<T>;
  highlight?: boolean;
}