import type { LeaveType } from "@viewmodel/leave/leavetype.viewmodel"

export interface LeaveBalance {
  employeeId?: number;
  leaveTypes: LeaveType[];
  refreshKey?: number;
}