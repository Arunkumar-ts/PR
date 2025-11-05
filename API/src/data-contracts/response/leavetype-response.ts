export default interface LeaveTypeResponse {
    leaveTypeId:      number;
    leaveTypeName:    string;
    totalProvided:    number;
    allowedPerMonth:  number;
    isActive:         boolean;
}
