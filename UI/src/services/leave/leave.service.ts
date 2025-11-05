import axiosInstance from "@utils/axios";
import type { LeaveViewModal } from "@viewmodel/leave/leave.viewmodal";
import type { PaginationRequest } from "@viewmodel/requests/common/pagination.request.viewmodel";
import type { EmployeeResponse } from "@viewmodel/responses/employee.response.viewmodel";
import type { PaginationResponse } from "@viewmodel/responses/common/pagination.response.viewmodel";
import type { LeavesResponse, ApiResponse,} from "@viewmodel/leave/recentleaves.viewmodel";
import type { LeaveFormViewModal } from "@viewmodel/leave/leaveentry.viewmodel";
import type { ReturnResponse } from "@viewmodel/responses/common/return.response";

export const insertLeaveRequest = async (
  leaveRequest: LeaveFormViewModal
): Promise<ReturnResponse | null> => {
  try {
    const response = await axiosInstance.post("/leave", leaveRequest,{
     validateStatus: (_status) => true,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to insert leave request", error);
    return null;
  }
};

export const updateLeaveRequest = async (
  id: number,
  leaveRequest: LeaveFormViewModal
): Promise<ReturnResponse | null> => {
  try {
    const response = await axiosInstance.put(`/leave/${id}`, leaveRequest,{
      validateStatus: (_status) => true,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to update leave request", error);
    return null;
  }
};

export const getLeaveAll = async (): Promise<LeaveViewModal[]> => {
  const response = await axiosInstance.get("/leave");
  return response.data.data.items;
};

export const getEmployeeList = async (
  pagination: PaginationRequest
): Promise<
  PaginationResponse<{ employeeId: number; employeeName: string }>
> => {
  try {
    const response = await axiosInstance.get<EmployeeResponse>("/employee", {
      params: pagination,
    });

    if (response.data.code === 200 && response.data.data) {
      // Filter the data to only id and name
      const mappedItems = response.data.data.items.map((emp: any) => ({
        employeeId: emp.employeeId,
        employeeName: emp.employeeName,
      }));

      return {
        items: mappedItems,
        totalCount: response.data.data.totalCount,
      };
    }

    return { items: [], totalCount: 0 };
  } catch (error) {
    console.error("Failed to fetch employee data", error);
    return { items: [], totalCount: 0 };
  }
};

export const getRecentLeavesByEmpId = async (
  employeeID: number
): Promise<LeavesResponse> => {
  const response = await axiosInstance.get<ApiResponse>(
    "leave/employee/recentleaves",
    {
      params: {
        employeeID,
      },
    }
  );

  return {
    recentLeaves: response.data.data.recentLeaves,
    leaveTaken: response.data.data.leaveTaken,
  };
};

export const getRecentLeavesAll = async (
  showAll: boolean
): Promise<LeavesResponse> => {
  const response = await axiosInstance.get<ApiResponse>("leave/recentleaves", {
    params: {
      showAll,
    },
  });
  
  const allrecentleaves = response.data.data;

  return {
    recentLeaves: allrecentleaves,
  };
};

export const getLeaveById = async (
  leaveRequestId: number
): Promise<LeaveViewModal[]> => {
  const response = await axiosInstance.get(`/leave/${leaveRequestId}`);
  return response.data.data;
};

export const deleteLeaveById = async (
  leaveRequestId: number
): Promise<void> => {
  await axiosInstance.delete(`/leave/${leaveRequestId}`);
};

export const getLeaveTypeById = async (
  leaveTypeId: number
): Promise<number[]> => {
  try {
    const response = await axiosInstance.get("/leaveType", {
      params: { leaveTypeId },
    });

    const data = response.data;
    const leaveTypes = Array.isArray(data) ? data : data?.data;

    if (Array.isArray(leaveTypes)) {
      return leaveTypes
        .map((leaveType) => leaveType?.leaveTypeId)
        .filter((id) => typeof id === "number");
    }

    return [];
  } catch (error) {
    console.error("Failed to fetch leave type by ID", error);
    return [];
  }
};
