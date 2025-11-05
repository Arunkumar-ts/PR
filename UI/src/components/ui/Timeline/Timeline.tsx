// Import Dependencies
import clsx from "clsx";

// Local Imports

import type { TimelineViewModal as TimeLineList } from "src/viewmodel/holiday/timeline.viewmodal";

const Timeline = (props: TimeLineList) => {
  const {
    className,
    lineSpace,
    style,
    children,
    
  } = props;

  return (
      <div
        className={clsx(
          "timeline flex flex-col",
          lineSpace && "line-space",
          className,
        )}
        style={{
          ...(style as React.CSSProperties),
         
        } as React.CSSProperties & Record<`--timeline-${string}`, string | undefined>}
      >
        {children}
      </div>
  );
};

Timeline.displayName = "Timeline";
export { Timeline };
