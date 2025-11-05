export interface Payslip {
  payslipId: string;
  employeeId: number;
  employeeName: string;
  employeeCode: string;
  designation: string;
  totalWorkingDay: number;
  totalLeaveTaken: number;
  lopCount?: number | null;
  employeeWorkingDay: number;
  basicSalary: number;
  lopAmount?: number | null;
  grossSalary: number;
  totalDeduction: number;
  netSalary: number;
}