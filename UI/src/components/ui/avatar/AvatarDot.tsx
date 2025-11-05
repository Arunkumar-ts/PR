// Import Dependencies
import { forwardRef } from "react";
import clsx from "clsx";

// Local Imports
import { setThisClass } from "@utils/setThisClass";
import { COLORS } from "@constants/app.constant";

// ----------------------------------------------------------------------

interface AvatarDotProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: (typeof COLORS)[number] | "neutral";
  isPing?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const AvatarDot = forwardRef<HTMLDivElement, AvatarDotProps>((props, ref) => {
  const { color = "neutral", isPing, className, children, ...rest } = props;
const COLORS = ["primary", "secondary", "info", "success", "warning", "error"] as const;

  return (
    <div
      className={clsx(
        "avatar-dot absolute rounded-full",
        color === "neutral"
          ? "bg-gray-300 dark:bg-dark-200"
          : [
              setThisClass(
                typeof color === "string" && (COLORS as readonly string[]).includes(color)
                  ? (color as typeof COLORS[number])
                  : "primary"
              ),
              "bg-this dark:bg-this-light"
            ],
        className,
      )}
      {...rest}
      ref={ref}
    >
      {isPing && (
        <span className="absolute inset-0 inline-flex h-full w-full animate-ping rounded-full bg-inherit opacity-80" />
      )}
      {children}
    </div>
  );
});

AvatarDot.displayName = "AvatarDot";

export { AvatarDot };
