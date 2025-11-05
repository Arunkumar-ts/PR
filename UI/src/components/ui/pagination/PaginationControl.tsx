import { forwardRef } from "react";
import clsx from "clsx";
import type {PaginationControlProps} from "@components/types/paginationcontrolprops"


const PaginationControl = forwardRef<HTMLElement, PaginationControlProps>(
  (props, ref) => {
   
  const {
      component: Component = "button",
      active,
      className,
      disabled,
      children,
      ...rest
    } = props;

    return (
      <Component
        {...rest}
        disabled={disabled}
        data-active={active || undefined}
        data-disabled={disabled || undefined}
        ref={ref}
        className={clsx(
          "pagination-control cursor-pointer",
          [
            active
              ? "active this:primary bg-this text-white disabled:cursor-not-allowed disabled:bg-this-light disabled:opacity-60 dark:bg-this-light dark:disabled:bg-this-darker"
              : disabled
              ? "disabled:cursor-not-allowed disabled:opacity-60"
              : "hover:bg-gray-300 focus-visible:bg-gray-300 active:bg-gray-300/80 dark:hover:bg-surface-1 dark:focus-visible:bg-surface-1 dark:active:bg-surface-1/90",
          ],
          className
        )}
      >
        {children}
      </Component>
    );
  }
);

PaginationControl.displayName = "PaginationControl";

export { PaginationControl };