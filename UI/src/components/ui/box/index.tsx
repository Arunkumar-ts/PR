// Import Dependencies
import { forwardRef } from "react";
import clsx from "clsx";

// ----------------------------------------------------------------------

type BoxProps = {
  component?: React.ElementType;
  className?: string;
  [key: string]: any;
};

const Box = forwardRef<HTMLElement, BoxProps>(({ component, className, ...rest }, ref) => {
  const Component = component || "div";

  return (
    <Component
      ref={ref}
      className={clsx("relative break-words print:border", className)}
      {...rest}
    />
  );
});

Box.displayName = "Box";

export { Box };
