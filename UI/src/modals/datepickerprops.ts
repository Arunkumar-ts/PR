import type { Options as FlatpickrOptions } from "flatpickr/dist/types/options";

export interface DatePickerProps {
  options?: Partial<FlatpickrOptions>;
  className?: string;
  isCalendar?: boolean;
  hasCalenderIcon?: boolean;
  [key: string]: any;
}