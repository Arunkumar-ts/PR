    export interface LeaveViewModal {
      leaveRequestID?: number;  
      employeeID?: number;
      employeeCode?:string;
      employeeName?:string;
      dateOfLeave?: Date;
      leaveTypeID?: number;
      leaveTypeName?:string;
      leaveSubTypeID?: number;
      leaveSubTypeName?:string;
      leaveSessionID?: number;
      leaveSessionName?:string;
      designation?:string;
      notes: string;
      days?: number;
      status: "approved" | "pending" | "rejected";
      createdOn: string;
      isLOP?:boolean;
      isAbsent?:boolean;
      avatar?:string;
    }