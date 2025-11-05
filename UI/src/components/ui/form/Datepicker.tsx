import { CalendarIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

import flatpickrCSS from "flatpickr/dist/themes/light.css?inline";
import "./Datepicker.css";
// Local Imports
import { Input } from "@components/ui";
import { useMergedRef } from "@hooks/index";
import { Flatpickr } from "./Flatpickr";
import {
  injectStyles,
  insertStylesToHead,
  makeStyleTag,
} from "@utils/dom/injectStylesToHead";

import type { ForwardedRef } from "react";
import type { Options as FlatpickrOptions } from "flatpickr/dist/types/options";
import type { DatePickerProps } from "../../../modals/datepickerprops";
import type { DatePickerRef } from "../../../modals/datepickerref";

const styles = `
  ${flatpickrCSS}
`;

const sheet = makeStyleTag();
injectStyles(sheet, styles);
insertStylesToHead(sheet);

const DatePicker = forwardRef<DatePickerRef, DatePickerProps>(
  (
    {
      options: userOptions = {},
      className,
      isCalendar = false,
      hasCalenderIcon = true,
      ...props
    },
    ref: ForwardedRef<DatePickerRef>
  ) => {
    const fp = useRef<Flatpickr | null>(null);

    const options: Partial<FlatpickrOptions> = {
      inline: isCalendar,
      position: "below",
      static: isCalendar,
      ...userOptions,
    };

    useEffect(() => {
      const calendarContainer = (fp.current as any)?.flatpickr?.calendarContainer;
      if (calendarContainer) {
        calendarContainer.classList.toggle("is-calendar", isCalendar);
      }
    }, [isCalendar]);

    useImperativeHandle(ref, () => ({
      focus() {
        (fp.current as any)?.flatpickr?.input?.focus();
      },
      blur() {
        (fp.current as any)?.flatpickr?.input?.blur();
      },
    }), []);

    const mergedRef = useMergedRef(fp);

    return (
      <Flatpickr
        className={clsx("cursor-pointer", isCalendar && "hidden", className)}
        options={options}
        ref={mergedRef}
        {...props}
        render={({ ...props }, inputRef:any) =>
          isCalendar ? (
            <input ref={inputRef} readOnly {...props} />
          ) : (
            <Input
              ref={inputRef}
              prefix={
                !userOptions?.inline && hasCalenderIcon && (
                  <CalendarIcon className="size-5" />
                )
              }
              readOnly
              {...props}
            />
          )
        }
      />
    );
  }
);

DatePicker.displayName = "DatePicker";

export { DatePicker };