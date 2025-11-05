import type { HolidayViewModal } from "../viewmodel/holiday/holiday.viewmodal";

export interface ApiResponse {
  code: number;
  message: string;
  data: HolidayViewModal[];
  errors: any;
}