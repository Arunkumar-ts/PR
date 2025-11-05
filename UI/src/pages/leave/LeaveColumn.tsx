import type { ColumnDef } from "@tanstack/react-table";
import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";
import { createColumnHelper } from "@tanstack/react-table";
import { IdCell, LeaveTypeCell, NameCell } from "@components/ui/commontable/Rows";
import { Badge } from "@components/ui";
import { CommonActions } from "@components/ui/commontable/CommonActions";
import type { ActionsViewmodel } from "@viewmodel/common/table-actions.viewmodel";


const columnHelper = createColumnHelper<LeaveViewModal>();

export const leaveColumns = (actions: ActionsViewmodel<LeaveViewModal>):
  ColumnDef<LeaveViewModal, any>[] => [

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
      cell: NameCell,
    }),

    columnHelper.accessor("leaveTypeName", {
      id: "leaveTypeName",
      header: "Leave Type",
      cell: LeaveTypeCell,
    }),

    columnHelper.accessor("leaveSubTypeName", {
      id: "leaveSubTypeName",
      header: "Sub Type",
      cell: (props) => <span>{props.getValue()}</span>,
      enableGlobalFilter: false,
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
      enableGlobalFilter: false,
    }),

    columnHelper.accessor("createdOn", {
      id: "createdOn",
      header: "Applied On",
      cell: (props) => {
        const value = props.getValue();
        if (!value) return null;
        const date = new Date(value);
        return <span>{date.toLocaleDateString("en-GB")}</span>;
      },
      enableSorting: false,
      enableGlobalFilter: false,
    }),

    columnHelper.accessor("status", {
      id: "status",
      header: () => <div style={{ textAlign: "center" }}>Status</div>,
      cell: () => {
        return <div style={{ textAlign: "center" }}>
          <Badge color="success" className="capitalize" >Approved</Badge>
        </div>
      },
      enableSorting: false
    }),

    columnHelper.display({
      id: "actions",
      header: () => <div style={{ textAlign: "center" }}>Actions</div>,
      cell: ({ row }) => (
        <CommonActions row={row.original} actions={actions} />
      ),
    }),

  ];