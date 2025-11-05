export default interface CreateLeaveRequest {
  employeeID:       number;
  dateOfLeave:      Date;  
  leaveTypeID:     number;
  leaveSubTypeID:  number;
  notes:           string;
  leaveSessionID?:  number;
}