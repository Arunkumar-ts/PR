
import type { LeaveSession, LeaveType } from "@viewmodel/leave/leavetype.viewmodel";

export interface UseLeaveDataReturn {
  leaveSessions: LeaveSession[];
  leaveTypes: LeaveType[];
  formattedLeaveSessions: {
    id: number;
    name: string;
    label: string;
    value: string | number;
  }[];
  formattedLeaveTypes: {
    id: number;
    name: string;
    label: string;
    value: string | number;
  }[];
  formattedLeaveSubTypes: {
    id: number;
    name: string;
    label: string;
    value: string | number;
  }[];
}