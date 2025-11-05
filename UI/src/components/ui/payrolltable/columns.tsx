import { createColumnHelper } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { RowActions } from "./rowaction";
import { IdCell, NameCell, SalaryCell } from "./rows";
import type { Payslip } from "@viewmodel/payroll/payslip.viewmodel";

const columnHelper = createColumnHelper<Payslip>();

export const payrollColumns: ColumnDef<Payslip, any>[] = [
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <input
       className="form-control size-4"
        type="checkbox"
        checked={table.getIsAllPageRowsSelected()}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <input
       className="form-control size-4"
        type="checkbox"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  }),
  columnHelper.accessor("employeeCode", {
    id: "id",
    header: "Employee Code",
    cell: IdCell,
  }),

  columnHelper.accessor("employeeName", {
    id: "employeeName",
    header: "Employee Name",
    cell: NameCell,
  }),

  columnHelper.accessor("designation", {
    id: "designation",
    header: "Designation",
    cell: (props) => <span>{props.getValue()}</span>,
  }),

  columnHelper.accessor("basicSalary", {
    id: "basicSalary",
    header: "Basic Salary",
    cell: SalaryCell,
  }),

  columnHelper.accessor("grossSalary", {
    id: "grossSalary",
    header: "Gross Salary",
    cell: SalaryCell,
  }),

  columnHelper.accessor("netSalary", {
    id: "netSalary",
    header: "Net Salary",
    cell: SalaryCell,
  }),

  columnHelper.display({
    id: "actions",
    header: "Actions",
    cell: RowActions,
  }),
];
