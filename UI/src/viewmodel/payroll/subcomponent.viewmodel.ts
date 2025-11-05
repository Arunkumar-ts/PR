import type { Row } from "@tanstack/react-table";
import type { Payslip } from "@viewmodel/payroll/payslip.viewmodel";
export interface SubComponent {
  row: Row<Payslip>;
  cardWidth: number;
}
