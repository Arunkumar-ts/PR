import type{ FlatpickrHook } from "../components/types/flatpickerhook"
import type { Options as FlatpickrOptions } from "flatpickr/dist/types/options";
import type { Instance as FlatpickrInstance } from "flatpickr/dist/types/instance";
import type { InputHTMLAttributes, ReactNode } from "react";

export interface FlatpickrProps {
  defaultValue?: string;
  value?: string | number | Date | Array<string | number | Date>;
  options?: Partial<FlatpickrOptions>;
  onChange?: FlatpickrHook;
  onOpen?: FlatpickrHook;
  onClose?: FlatpickrHook;
  onMonthChange?: FlatpickrHook;
  onYearChange?: FlatpickrHook;
  onReady?: FlatpickrHook;
  onValueUpdate?: FlatpickrHook;
  onDayCreate?: FlatpickrHook;
  onCreate?: (fp: FlatpickrInstance) => void;
  onDestroy?: (fp: FlatpickrInstance | null) => void;
  className?: string;
  children?: ReactNode;
  render?: (
    props: InputHTMLAttributes<HTMLInputElement>,
    ref: (node: HTMLInputElement | null) => void
  ) => ReactNode;
  [key: string]: any; // For passing other native input props
}