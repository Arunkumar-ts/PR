
import type { ElementType } from "react";
import type { ComponentPropsWithoutRef } from "react";
import type { PaginationControl } from "../../components/ui/pagination/PaginationControl";

export interface PaginationViewModel {
  total: number;
  value?: number;
  defaultValue?: number;
  onChange?: (page: number) => void;
  disabled?: boolean;
  getItemProps?: (page: number) => React.HTMLAttributes<HTMLElement>;
  className?: string;
  classNames?: Record<string, string>;
  siblings?: number;
  boundaries?: number;
  children?: React.ReactNode;
  onNextPage?: (event: React.SyntheticEvent) => void;
  onPreviousPage?: (event: React.SyntheticEvent) => void;
  onFirstPage?: (event: React.SyntheticEvent) => void;
  onLastPage?: (event: React.SyntheticEvent) => void;
}


export type UsePaginationViewModal = {
    total: number;
    siblings?: number;
    boundaries?: number;
    page?: number;
    initialPage?: number;
    onChange?: (page: number) => void;
};

export interface CommonPaginationViewModal {
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  OnChange?: (page: number) => void;
}

export interface PaginationControlViewModal extends React.HTMLAttributes<HTMLElement> {
  component?: React.ElementType;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export interface PaginationDotsViewModal {
  icon?: React.ElementType;
}

export interface EdgeComponentViewModal {
  icon: ElementType;
  type: "next" | "previous";
  action: string;
};

export type InnerComponentViewModal = ComponentPropsWithoutRef<typeof PaginationControl> & {
  Icon?: ElementType;
};

