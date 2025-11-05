import axiosInstance from "../utils/axios"; 
import type { LeaveType } from "@viewmodel/leave/leavetype.viewmodel";


export const getLeaveType = async (): Promise<LeaveType[]> => {
  try {
    const response = await axiosInstance.get("/leaveType");
    const data = response.data;
    if (Array.isArray(data)) return data;
    if (data?.data && Array.isArray(data.data)) return data.data;

    return [];
  } catch (error) {
    console.error("Failed to fetch leave sessions", error);
    return [];
  }
};

export const getLeaveTypeById = async (
  leaveTypeId: number
): Promise<LeaveType[]> => {
  try {
    const response = await axiosInstance.get("/leaveType", {
      params: { leaveTypeId },
    });

    const data = response.data;
   const leaveTypes = Array.isArray(data) ? data : data?.data;

    if (Array.isArray(leaveTypes)) {
      // Optionally filter again on frontend
      return leaveTypes.filter(
        (leaveType) => leaveType?.leaveTypeId === leaveTypeId
      );
    }

    return [];
  } catch (error) {
    console.error("Failed to fetch leave type by ID", error);
    return [];
  }
};