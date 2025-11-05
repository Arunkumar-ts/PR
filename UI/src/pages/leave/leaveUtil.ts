import { manualLeavebgcolors } from "@pages/leave/Leave.Enum";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export const getColorClass = (type: manualLeavebgcolors): string => {
  const key =
    (Object.keys(manualLeavebgcolors).find((k) =>
      type.toLowerCase().includes(k.toLowerCase())
    ) as keyof typeof manualLeavebgcolors) || "Default";
  return manualLeavebgcolors[key].toLowerCase();
};

export function getInitialColorByDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  const day = d.getDate();

  if (day <= 10) return "primary";
  else if (day <= 20) return "secondary";
  else if (day <= 25) return "warning";
  else return "info";
}

export const correctToIST = (utcDateStr: string) => {
  const utcDate = new Date(utcDateStr);

  const istDateStr = utcDate.toLocaleString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return istDateStr;
};

export const getDaysLeft = (utcDateStr: string) => {
  const leaveDate = dayjs.utc(utcDateStr).tz("Asia/Kolkata").startOf("day");
  const today = dayjs().tz("Asia/Kolkata").startOf("day");

  const diffDays = leaveDate.diff(today, "day");

  if (diffDays === 0) return "Today";
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? "s" : ""} left`;
  return "Completed";
};
