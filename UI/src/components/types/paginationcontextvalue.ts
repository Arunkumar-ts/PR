export interface PaginationContextValue {
  // Define the shape of the context here. Example:
  range: (number | "dots")[];
  active: number;
  disabled?: boolean;
  classNames?: Partial<Record<"root", string>>;
  onChange: (page: number) => void;
  onNext?: (event?: any) => void;
  onPrevious?: (event?: any) => void;
  onFirst?: (event?: any) => void;
  onLast?: (event?: any) => void;
  getItemProps?: (page: number) => Record<string, any>;
  total: number;
}