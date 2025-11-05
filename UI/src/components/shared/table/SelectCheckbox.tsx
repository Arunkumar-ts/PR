import React from "react";

// Local Imports
import { Checkbox } from "@components/ui";

import type{ TableCell } from "../../types/Action";
// ----------------------------------------------------------------------



export function SelectHeader<T>({ table }: TableCell<T>): React.JSX.Element {
  return (
    <div className="flex items-center justify-center">
      <Checkbox
        className="size-4.5"
        color="error"
        checked={table.getIsAllRowsSelected()}
        indeterminate={table.getIsSomeRowsSelected()}
        onChange={table.getToggleAllRowsSelectedHandler()}
      />
    </div>
  );
}


export function SelectCell<T>({ row }: TableCell<T>): React.JSX.Element {
  return (
    <div className="flex items-center justify-center">
      <Checkbox
        className="size-4.5"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        indeterminate={row.getIsSomeSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    </div>
  );
}