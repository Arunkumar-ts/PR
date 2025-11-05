import type { EmployeeViewModel } from "../employee/employee.viewmodel";
import type { PaginationResponse } from "../responses/common/pagination.response.viewmodel";

export interface EmployeeResponse {
  code: number;
  message: string;
  data: PaginationResponse<EmployeeViewModel>;
}