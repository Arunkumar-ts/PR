import axiosInstance from "@utils/axios";
import type { EmployeeViewModel } from "@viewmodel/employee/employee.viewmodel";
import type { PaginationRequest } from "@viewmodel/requests/common/pagination.request.viewmodel";
import type { EmployeeResponse } from "@viewmodel/responses/employee.response.viewmodel";
import type { PaginationResponse } from "@viewmodel/responses/common/pagination.response.viewmodel";
import type { EmployeeEntryViewModel } from "@viewmodel/employee/employeeentry.viewmodel";
import type { ReturnResponse } from "@viewmodel/responses/common/return.response";

export const getEmployeeList = async (
  pagination: PaginationRequest
): Promise<PaginationResponse<EmployeeViewModel>> => {
  try {
    const response = await axiosInstance.get<EmployeeResponse>("/employee", {
      params: pagination,
    });

    if (response.data.code === 200 && response.data.data) {
      return {
        items: response.data.data.items,
        totalCount: response.data.data.totalCount,
      };
    }

    return { items: [], totalCount: 0 };
  } catch (error) {
    console.error("Failed to fetch employee data", error);
    return { items: [], totalCount: 0 };
  }
};

export const getEmployeeTemplate = async (): Promise<string | null> => {
  try {
    const response = await axiosInstance.get("/employee/import/template");

    if (response.data.code === 200 && response.data.data) {
      return response.data.data; // base64 string
    }

    console.error("Failed to get template: ", response.data.message);
    return null;
  } catch (error) {
    console.error("Error fetching template", error);
    return null;
  }
};

export const GetById = async (
  employeeId: number
): Promise<EmployeeEntryViewModel | null> => {
  try {
    const response = await axiosInstance.get(`/employee/${employeeId}`);
    const data = response.data;

    if (data.code === 200) {
      return data.data as EmployeeEntryViewModel;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Failed to fetch employe", error);
    return null;
  }
};

export const Import = async (
  formfile: File
): Promise<ReturnResponse | null> => {
  try {
    const formData = new FormData();
    formData.append("file", formfile);
    const response = await axiosInstance.post(`/employee/import`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      validateStatus: (_status) => true,
    });
    const data: ReturnResponse = response.data;
    return data;
  } catch (error) {
    return null;
  }
};

export const deleteEmployee = async (
  employeeId: number
): Promise<ReturnResponse | null> => {
  try {
    const response = await axiosInstance.delete(`/employee/${employeeId}`, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      validateStatus: (_status) => true,
    });

    const data: ReturnResponse = response.data;
    return data;
  } catch (error) {
    console.error("Error deleting employee:", error);
    return null;
  }
};
