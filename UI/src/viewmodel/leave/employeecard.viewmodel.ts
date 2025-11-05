export interface EmployeeCard {
  leavereqid?:number;
  uid?: number;
  name?: string;
  designation?: string;
  avatar?: string;
  dateofleave?: Date | null;
  leaveType?: string;
  remainingLeave?: number | null;
  reason?: string; 
  createdon?:string;
}