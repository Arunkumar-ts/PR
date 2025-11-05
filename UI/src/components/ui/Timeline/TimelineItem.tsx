// Import Dependencies
import relativeTime from "dayjs/plugin/relativeTime";
import dayjs from "dayjs";
import clsx from "clsx";

// Local Imports
import { setThisClass } from "@utils/setThisClass";
// Update the import path below to the correct location if needed
import { useLocaleContext } from "@contexts/locale/context";
import { COLORS } from "@constants/app.constant";
import type { TimelineViewModal as Timeline } from "../../../viewmodel/holiday/timeline.viewmodal";
// ----------------------------------------------------------------------

dayjs.extend(relativeTime);

const variants = {
  filled: "bg-this dark:bg-this-light",
  outlined: "border-2 border-this dark:border-this-light",
};

const neutralVariant = {
  filled: "bg-gray-300 dark:bg-dark-400",
  outlined: "border-2 border-gray-300 dark:border-dark-400",
};

const  TimelineItem = ({
  children,
  title,
  subtext,
  backgroundColor,
  textColor,
  time,
  point,
  color = "neutral",
  variant = "filled",
  className,
  classNames = {},
  isPing,
  isTimeNeed = true,
  ...rest
}: Timeline) => {
  const { locale } = useLocaleContext() as { locale: string };

  const formattedTime = dayjs(time).locale(locale).fromNow();

  const pointNode = (
    <div
      className={clsx(
        "timeline-item-point relative flex shrink-0 items-center justify-center rounded-full",
        color === "neutral"
          ? neutralVariant[variant as keyof typeof neutralVariant]
          : [
              setThisClass(
                (COLORS as readonly string[]).includes(color)
                  ? (color as
                      | "primary"
                      | "secondary"
                      | "info"
                      | "success"
                      | "warning"
                      | "error")
                  : "primary"
              ),
              variants[variant as keyof typeof neutralVariant],
            ],
        classNames?.point
      )}
    >
      {isPing && (
        <span className="inline-flex h-full w-full animate-ping rounded-full bg-inherit opacity-80"></span>
      )}
    </div>
  );

  return (
    <div
      className={clsx("timeline-item", className, classNames?.root)}
      {...rest}
    >
      {point ? point : pointNode}

      <div
        className={`timeline-item-content-wrappper ${classNames?.contentWrapper}`}
      >
        <div className="flex flex-row justify-between items-center pb-1.5">
          <h3
            className={clsx(
              "font-bold text-lg leading-none text-gray-600 dark:text-dark-100",
              classNames?.title
            )}
          >
            {title}
          </h3>

          {subtext && (
            <span
              style={{ backgroundColor: backgroundColor, color: textColor }}
              className="ml-2 text-xs font-semibold px-2 py-0.5 rounded"
            >
              {subtext}
            </span>
          )}

          {isTimeNeed ? (
            <span
              className={clsx(
                "text-xs text-gray-400 dark:text-dark-300",
                classNames?.time
              )}
            >
              {formattedTime}
            </span>
          ) : (
            <></>
          )}
        </div>
        <div
          className={clsx("timeline-item-content py-1", classNames?.content)}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export { TimelineItem };
