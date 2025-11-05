export interface LeaveSession {
  sessionId: number;
  name: string;
}

export interface LeaveType {
  leaveTypeId: number;
  leaveTypeName: string;
  totalProvided: number;
  allowedPerMonth: number;
  isActive: boolean;
}

export interface LeaveSubType {
  leaveSubTypeId: number;
  leaveSubTypeName: string;
  daysToReduced: number;
  }