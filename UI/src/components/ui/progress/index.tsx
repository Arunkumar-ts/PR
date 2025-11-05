import { forwardRef } from "react";
import clsx from "clsx";
import { manualLeavebgcolors } from "@pages/leave/Leave.Enum";
import type { ProgressProps } from "../../../modals/progressprop";
// Local Imports
import { setThisClass } from "@utils/setThisClass";

const Progress = forwardRef<HTMLDivElement, ProgressProps>((props, ref) => {
  const {
    children,
    value = 0,
    showRail = true,
    isActive = false,
    isIndeterminate = false,
    unstyled = false,
    color = "neutral",
    variant = "default",
    className,
    classNames,
    animationDuration,
    style = {},
    rootProps = {},
    manualLeaveType,
    ...rest
  } = props;

  const isUsingManualLeave = !!manualLeaveType;
  const leaveBgColor = manualLeaveType
    ? manualLeavebgcolors[manualLeaveType]
    : "";

  return (
    <div
      {...rootProps}
      className={clsx(
        "progress-rail",
        showRail &&
          !unstyled &&
          !isUsingManualLeave && [
            // only apply default rail styles if not using manualLeaveType
            color === "neutral" || variant !== "soft"
              ? "bg-gray-150 dark:bg-dark-500"
              : [
                  setThisClass(
                    [
                      "primary",
                      "secondary",
                      "info",
                      "success",
                      "warning",
                      "error",
                    ].includes(color as string)
                      ? (color as
                          | "primary"
                          | "secondary"
                          | "info"
                          | "success"
                          | "warning"
                          | "error")
                      : "primary"
                  ),
                  "bg-this/[.15] dark:bg-this-light/25",
                ],
          ],
        className,
        classNames?.root
      )}
    >
      <div
        {...rest}
        ref={ref}
        className={clsx(
          "progress relative rounded-full transition-[width] ease-out",
          !unstyled &&
            (isUsingManualLeave
              ? leaveBgColor // if using manual leave type, apply direct class
              : color === "neutral"
              ? "bg-gray-500 dark:bg-dark-400"
              : [
                  setThisClass(
                    [
                      "primary",
                      "secondary",
                      "info",
                      "success",
                      "warning",
                      "error",
                    ].includes(color as string)
                      ? (color as
                          | "primary"
                          | "secondary"
                          | "info"
                          | "success"
                          | "warning"
                          | "error")
                      : "primary"
                  ),
                  "bg-this dark:bg-this-light",
                ]),
          isActive && "is-active",
          isIndeterminate
            ? "is-indeterminate"
            : "flex items-center justify-end leading-none",
          classNames?.bar
        )}
        style={{
          width: isIndeterminate ? "100%" : `${value}%`,
          animationDuration,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
});

Progress.displayName = "Progress";

export { Progress };
