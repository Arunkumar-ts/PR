import { createColumnHelper } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { HighlightableCell } from "@components/shared/table/HighlightableCell";
import { RowActions } from "./RowActions";
import { IdCell } from "./rows";
import { Badge } from "@components/ui";
import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";

const columnHelper = createColumnHelper<LeaveViewModal>();

export const leaveColumns: ColumnDef<LeaveViewModal, any>[] = [
 
  // Hidden employeeCode used internally
  columnHelper.accessor("employeeCode", {
    id: "employeeCode",
    header: "Employee Code",
    cell: IdCell,
  }),

  // Visible columns
  columnHelper.accessor("employeeName", {
    id: "employeeName",
    header: "Employee Name",
    cell: HighlightableCell,
  }),
  columnHelper.accessor("leaveTypeName", {
    id: "leaveTypeName",
    header: "Leave Type",
    cell: (props) => <span>{props.getValue()}</span>,
  }),
  columnHelper.accessor("leaveSubTypeName", {
    id: "leaveSubTypeName",
    header: "Sub Type",
    cell: (props) => <span>{props.getValue()}</span>,
  }),
  
  columnHelper.accessor("dateOfLeave", {
    id: "dateOfLeave",
    header: "Date of Leave",
    cell: (props) => {
      const value = props.getValue();
      if (!value) return null;
      const date = new Date(value);
      return <span>{date.toLocaleDateString("en-GB")}</span>;
    },
  }),
 
  columnHelper.accessor("createdon", {
  id: "createdOn",
  header: "Applied On",
  cell: (props) => {
    const value = props.getValue();
    if (!value) return null;
    const date = new Date(value);
    return <span>{date.toLocaleDateString("en-GB")}</span>;
  },
}),

  columnHelper.accessor("status", {
  id: "status",
  header: "Status",
  cell: () => {
    return <Badge color="success" className="capitalize">Approved</Badge>;
  },
}),
  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: RowActions,
  }),
];