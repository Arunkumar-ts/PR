import { useEffect, useState } from "react";
import dayjs from "dayjs";
import type { HolidayViewModal } from "../viewmodel/holiday/holiday.viewmodal";
import { type EventInput } from "@fullcalendar/core";
import type { TimelineItemChildViewModal } from "../viewmodel/holiday/timeline-itemchild.viewmodal";
import { getHolidayAll } from "../services/holidayall.service";

export const useHolidayList = (show: boolean): {
  events: EventInput[];
  timelineList: TimelineItemChildViewModal[];
  loading: boolean;
  error: Error | null;
} => {
  const [events, setEvents] = useState<EventInput[]>([]);
  const [timelineList, setTimelineList] = useState<TimelineItemChildViewModal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetchData();
  }, [show]);

  const fetchData = async () => {
      try {
        setLoading(true);
        const holidays: HolidayViewModal[] = await getHolidayAll(true);
        const calendarEvents: EventInput[] = holidays.map((holiday) => ({
          title: holiday.holidayName,
          start: holiday.dateOfHoliday,
          allDay: true,
          backgroundColor: holiday.isOptional ? "#fe7f00" : "#0dcd94",
          borderColor: holiday.isOptional ? "#d96b00" : "#0cba88",
          textColor: "#fff",
        }));

        const upcomingHolidays: HolidayViewModal[] = await getHolidayAll(show);
        const timelineEvents: TimelineItemChildViewModal[] = upcomingHolidays.map(
          (holiday) => ({
            id: holiday.holidayId,
            title: dayjs(holiday.dateOfHoliday).format("dddd, MMM D, YYYY"),
            content: holiday.holidayName,
            color: holiday.isOptional ? "warning" : "success",
            backgroundColor: holiday.isOptional ? "#fe7f00" : "#0dcd94",
            textColor: "#fff",
            subtext: holiday.isOptional
              ? "Selective holiday"
              : "Standard holiday",
          })
        );

        setEvents(calendarEvents);
        setTimelineList(timelineEvents);
        setLoading(false);
      } catch (err: any) {
        setError(err);
        setLoading(false);
      }
    };

  return { events, timelineList, loading, error};
};