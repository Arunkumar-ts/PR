export interface LeaveFormViewModal {
  leaveRequestID?: number;  
  employeeID?: number;
  dateOfLeave?: string;
  leaveTypeID?: number;
  leaveSubTypeID?: number;
  leaveSessionID?: number;
  notes: string;
}