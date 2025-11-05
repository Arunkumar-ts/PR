import type { Table } from '@tanstack/table-core';

export interface BasicCellProps<T> {
  getValue: () => string | number;
  table: Table<T>;
  row?: any; // Add row as an optional prop for components that need it
}
