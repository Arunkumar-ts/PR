import { forwardRef } from "react";
import clsx from "clsx";

// ----------------------------------------------------------------------

type SwapComponentProps = {
  children?: React.ReactNode;
  className?: string;
  component?: React.ElementType;
  [key: string]: any;
};

function createSwapComponent({ currentVal }: { currentVal: string }) {
  const Component = forwardRef<HTMLElement, SwapComponentProps>((props, ref) => {
    const { children, className, component, ...rest } = props;
    const Tag = component || "div";
    return (
      <Tag
        {...{ [`data-swap-${currentVal}`]: true }}
        ref={ref}
        className={clsx(
          "z-10 col-start-1 row-start-1 fill-current transition-[transform,opacity] duration-300 ease-out",
          `swap-${currentVal}`,
          className,
        )}
        {...rest}
      >
        {children}
      </Tag>
    );
  });

  Component.displayName = "Swap" + currentVal;

  return Component;
}

export const SwapOn = createSwapComponent({ currentVal: "on" });
export const SwapOff = createSwapComponent({ currentVal: "off" });
