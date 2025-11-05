// Import Dependencies
import React from "react";
import { Avatar } from "@components/ui";
// Local Imports
import { ensureString } from "@utils/ensureString";
import { Highlight } from "../Highlight";
import type{ TableCellProps } from "../../types/TableTypes";
// ----------------------------------------------------------------------

export function HighlightableCell<T>({
  getValue,
  table,
  row,
}: TableCellProps<T>): React.ReactElement {
  const query = ensureString(table.getState()?.globalFilter);
  const name = (row.original as any)?.employeeName ?? ""; // Adjust as needed
  const avatar = (row.original as any)?.avatar ?? ""; // Adjust as needed
  
  return (
     <div className="flex items-center space-x-4 ">
        <Avatar
        size={9}
        src={avatar}
        name={name}
        classNames={{ initial: "text-xs-plus" }}
      />
     <span className="font-bold">
      <Highlight query={query}>{getValue()}</Highlight>
    </span>
     </div>
   
  );
}