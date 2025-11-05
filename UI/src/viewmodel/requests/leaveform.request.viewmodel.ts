export interface LeaveForm {
  employeeId?: number;
  leaveDate?: Date;
  leaveTypeId?: number;
  leaveSubTypeId?: number;
  sessionId?: number;
  reason: string;
}
