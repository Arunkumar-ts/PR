export default interface LeaveListResponse {
  leaveRequestID:     number;
  employeeCode:       string;
  employeeName:       string;
  dateOfLeave:        Date;
  notes:              string;
  leaveSessionName?:  string;
  leaveTypeName :     string;
  leaveSubTypeName:   string;
  createdOn:          Date;
  designation:        string;
  daysToReduced:      number
 }