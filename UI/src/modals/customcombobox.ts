import type {ComboboxItem} from "@components/types/comboboxitem";

export  interface CustomComboboxProps {
  data: ComboboxItem[];
  multiple?: boolean;
  placeholder?: string;
  label?: string;
  error?: string;
  displayField?: string;
  searchFields?: string[];
  highlight?: boolean;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  rootProps?: React.HTMLAttributes<HTMLDivElement>;
  className?: string;
  classNames?: {
    root?: string;
    input?: string;
    dropdown?: string;
    [key: string]: string | undefined;
  };
  // Additional props
  [key: string]: any;
}