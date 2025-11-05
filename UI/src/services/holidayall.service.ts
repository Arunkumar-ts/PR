import axiosInstance from "@utils/axios";
import type { ApiResponse } from "../modals/apiresponse";
import type { HolidayViewModal } from "../viewmodel/holiday/holiday.viewmodal";

export const getHolidayAll = async (showAll: boolean): Promise<HolidayViewModal[]> => {
  const response = await axiosInstance.get<ApiResponse>("/holiday", {
    params: { showAll }
  });
  return response.data.data;
};