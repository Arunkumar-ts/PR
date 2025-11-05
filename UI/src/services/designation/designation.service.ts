import axiosInstance from "@utils/axios";
import type DesignationViewModel from "@viewmodel/designation/designation.viewmodel";

export const getAll = async (): Promise<DesignationViewModel[]> => {
  try {
    const response = await axiosInstance.get("/designation");
    return response.data.data;
  }
   catch (error) {
    return [];
  }
};