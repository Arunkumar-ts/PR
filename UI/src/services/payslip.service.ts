import axiosInstance from "../utils/axios";
import type { PayslipResponse } from "@viewmodel/responses/payslip.response.viewmodel";
import type { Payslip } from "@viewmodel/payroll/payslip.viewmodel";
import type { PayslipRequest } from "@viewmodel/requests/payroll/payslip.request.viewmodel";

export const generate = async (
  request: PayslipRequest
): Promise<{ success: boolean }> => {
  try {
    const response = await axiosInstance.post("/payslip", request);
    const apiData = response.data?.data as PayslipResponse;
    const success = apiData?.success ?? false;
    return { success };
  } catch (error) {
    console.error("Failed to generate payslips:", error);
    return { success: false };
  }
};

export const getall = async (startDate: string): Promise<Payslip[]> => {
  try {
    const response = await axiosInstance.get("/payslip", {
      params: { startDate },
    });

    const data = response.data;

    if (Array.isArray(data)) return data;
    if (data?.data && Array.isArray(data.data)) return data.data;

    return [];
  } catch (error) {
    console.error("Failed to fetch payslips:", error);
    return [];
  }
};

export const getpdf = async (id: string): Promise<string> => {
  try {
    const response = await axiosInstance.get(`/payslip/${id}`);
    return response.data?.data;
  } catch (error) {
    console.error("Failed to download payslip PDF:", error);
    return "";
  }
};

export const getexcel = async (startDate: string): Promise<string> => {
  try {
    const response = await axiosInstance.get("/payslip/excel", {
      params: { startDate },
    });
    return response.data?.data;
  } catch (error) {
    console.error("Failed to download Excel file:", error);
    return "";
  }
};
