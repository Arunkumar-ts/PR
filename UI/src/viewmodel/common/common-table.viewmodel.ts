import type {  ColumnDef, Row  } from "@tanstack/react-table";
import type { ActionsViewmodel } from "./table-actions.viewmodel";

export interface CommonTableViewmodel<T extends object> {
  data: T[];
  columns: ColumnDef<T, ActionsViewmodel<T>>[];
  SubComponent?:  (props: { row: Row<T>; cardWidth: number }) => React.ReactNode;
  onSelectedRow?: (ids: number[]) => void;
  resetSignal?: number;
}