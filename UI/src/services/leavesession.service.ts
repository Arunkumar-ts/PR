import axiosInstance from "../utils/axios"; 
import type { LeaveSession } from "@viewmodel/leave/leavetype.viewmodel";


export const getLeaveSessions = async (): Promise<LeaveSession[]> => {
  try {
    const response = await axiosInstance.get("/leaveSession");
    const data = response.data;

    if (Array.isArray(data)) return data;
    if (data?.data && Array.isArray(data.data)) return data.data;

    return [];
  } catch (error) {
    console.error("Failed to fetch leave sessions", error);
    return [];
  }
};

