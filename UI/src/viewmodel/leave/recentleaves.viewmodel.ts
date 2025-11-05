import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";
export interface Leave {
  uid: string;
  name: string;
  avatar?: string;
  time: string;
  daysleft: string;
}

export interface LeaveTaken {
  [leaveType: string]: number;
}

export interface ApiResponse {
  success: boolean;
  data: {
    recentLeaves: LeaveViewModal[];
    leaveTaken: LeaveTaken;
  };
}

export interface LeavesResponse {
  recentLeaves: LeaveViewModal[];
  leaveTaken: LeaveTaken;
}

export interface RecentLeaves{
   employeeID?: number;
   refreshKey?: number;
}



