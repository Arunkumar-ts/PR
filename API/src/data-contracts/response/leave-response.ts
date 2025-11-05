export default interface LeaveResponse {
  leaveRequestID: number;
  employeeID: number;
  dateOfLeave: Date;
  leaveTypeID: number;
  leaveSubTypeID: number;
  notes: string;
  leaveSessionID?: number;
 }