export interface PayslipRequest {
    startDate:  Date;
    endDate:    Date;
    employeeId?: number[];
}

export interface PayrollTableRequest  {
  startDate: string | null;
  endDate: string | null;
  onSelectedEmployees: (employeeIds: number[]) => void;
  resetSignal?: number;
};