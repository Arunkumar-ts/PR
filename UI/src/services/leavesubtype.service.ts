import axiosInstance from "../utils/axios"; 
import type { LeaveSubType } from "@viewmodel/leave/leavetype.viewmodel";


export const getLeaveSubType = async (): Promise<LeaveSubType[]> => {
  try {
    const response = await axiosInstance.get("/leaveSubType");
    const data = response.data;
    if (Array.isArray(data)) return data;
    if (data?.data && Array.isArray(data.data)) return data.data;

    return [];
  } catch (error) {
    console.error("Failed to fetch leave subtypes", error);
    return [];
  }
};

