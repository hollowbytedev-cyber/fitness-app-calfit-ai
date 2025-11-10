import {
  addDays,
  endOfDay,
  endOfWeek,
  format,
  parseISO,
  setHours,
  setMinutes,
  setSeconds,
  startOfDay,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from "date-fns";
export interface WeekRange {
  startDate: string;
  endDate: string;
}
type TimeParts = {
  hrs: number;
  mins: number;
};

export const formatToDateOnly = (isoDateString: string): string => {
  return isoDateString.split("T")[0];
  // return format(parseISO(isoDateString), "yyyy-MM-dd");
};

export const extractDateKey = (isoString: string) => isoString.split("T")[0];

const dayMap: any = {
  Sunday: "S",
  Monday: "M",
  Tuesday: "T",
  Wednesday: "W",
  Thursday: "T",
  Friday: "F",
  Saturday: "S",
};

export function getDayInfo(date = new Date()) {
  const dayNameFull = format(date, "EEEE"); // Full day name e.g., "Monday"
  const dayName = dayMap[dayNameFull];
  const dayNumber = format(date, "d"); // Day of month without leading zero

  return {
    dayName,
    dayNumber: Number(dayNumber),
  };
}

export function formatUTCDate(
  input: string | Date,
  dateFormat: string
): string {
  const date = new Date(input);

  const utcDate = new Date(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate()
  );

  return format(utcDate, dateFormat);
}

// // Example usage
// console.log(getDayInfo()); // e.g., { dayName: 'W', dayNumber: 22 }
// console.log(getDayInfo(new Date("2025-05-23"))); // { dayName: 'F', dayNumber: 23 }

export function getNextThreeWeekdays(
  dateString: string
): { day: string; date: string }[] {
  // output: [{ day: "Monday", date: "May 26" }, { day: "Tuesday", date: "May 27" }, ...]
  const baseDate = parseISO(dateString);

  return [0, 1, 2].map((offset) => {
    const newDate = addDays(baseDate, offset);
    return {
      day: format(newDate, "EEEE"), // e.g., "Monday"
      date: format(newDate, "MMMM d"), // e.g., "May 26"
    };
  });
}

//Input: 2025-05-27T00:00:00  Output: Monday
export function getFullDayNameFromISODate(dateString: string) {
  const parsed = parseISO(formatToDateOnly(dateString));
  return format(parsed, "EEEE");
}

export function getDurationFormatted(
  start: string | Date,
  end: string | Date
): string {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const diffMs = endDate.getTime() - startDate.getTime();
  const diffMinutes = Math.floor(diffMs / 1000 / 60);

  const hours = Math.floor(diffMinutes / 60);
  const minutes = diffMinutes % 60;

  return `${hours}h ${minutes}min`;
}

export const formatMinutesToTimeString = (totalMinutes: number): string => {
  const hours = Math.round(totalMinutes / 60);
  const minutes = Math.round(totalMinutes % 60);
  let result = "";

  if (hours > 0) result += `${hours}h`;
  if (minutes > 0) result += hours > 0 ? ` ${minutes}m` : `${minutes}m`;

  return result || "0m";
};

export const getCustomWeekRanges = (): {
  thisWeek: WeekRange;
  lastWeek: WeekRange;
  twoWeeksAgo: WeekRange;
  threeWeeksAgo: WeekRange;
} => {
  const today = new Date();

  const getWeekRange = (weeksAgo: number): WeekRange => {
    const weekStart = startOfWeek(subWeeks(today, weeksAgo), {
      weekStartsOn: 0, // Sunday
    });
    const weekEnd = addDays(weekStart, 6); // Saturday

    return {
      startDate: format(weekStart, "yyyy-MM-dd"),
      endDate: format(weekEnd, "yyyy-MM-dd"),
    };
  };

  return {
    thisWeek: getWeekRange(0),
    lastWeek: getWeekRange(1),
    twoWeeksAgo: getWeekRange(2),
    threeWeeksAgo: getWeekRange(3),
  };
};

type SleepWeekRange = {
  startDate: Date;
  endDate: Date;
};

export const getCustomSleepWeekRanges = (): {
  thisWeek: SleepWeekRange;
  lastWeek: SleepWeekRange;
  twoWeeksAgo: SleepWeekRange;
  threeWeeksAgo: SleepWeekRange;
} => {
  const today = new Date();

  const getSleepWeekRange = (weeksAgo: number): SleepWeekRange => {
    // normal week start (Sunday 00:00)
    const sundayStart = startOfWeek(subWeeks(today, weeksAgo), {
      weekStartsOn: 0,
    });

    // go back to Saturday and set time to 7PM
    const weekStart = setSeconds(
      setMinutes(setHours(addDays(sundayStart, -1), 19), 0),
      0
    );

    // week end is *next Sunday* 12:00 PM (noon)
    const weekEnd = setSeconds(
      setMinutes(setHours(addDays(sundayStart, 7), 12), 0),
      0
    );

    return {
      startDate: weekStart,
      endDate: weekEnd,
    };
  };

  return {
    thisWeek: getSleepWeekRange(0),
    lastWeek: getSleepWeekRange(1),
    twoWeeksAgo: getSleepWeekRange(2),
    threeWeeksAgo: getSleepWeekRange(3),
  };
};

export const getCustomMonthRanges = (): {
  last1Month: DateRange;
  last3Months: DateRange;
  last6Months: DateRange;
} => {
  const today = new Date();

  const getMonthRange = (monthsAgo: number): DateRange => {
    const startDate = subMonths(today, monthsAgo);
    return {
      startDate: format(startDate, "yyyy-MM-dd"),
      endDate: format(today, "yyyy-MM-dd"),
    };
  };

  return {
    last1Month: getMonthRange(1),
    last3Months: getMonthRange(3),
    last6Months: getMonthRange(6),
  };
};

interface DateRange {
  startDate: string;
  endDate: string;
}

type RangeType = "today" | "week";

export function getDateRange(range: RangeType) {
  const now = new Date();

  if (range === "today") {
    return {
      startDate: startOfDay(now),
      endDate: endOfDay(now),
    };
  }

  if (range === "week") {
    return {
      startDate: startOfWeek(now, { weekStartsOn: 0 }), // Sunday
      endDate: endOfWeek(now, { weekStartsOn: 0 }), // Saturday
    };
  }

  throw new Error("Invalid range type");
}

export function getSleepDateRange(range: RangeType) {
  const now = new Date();

  if (range === "today") {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 1);
    startDate.setHours(19, 0, 0, 0); // 7:00 PM yesterday
    const endDate = new Date(today);
    endDate.setHours(18, 0, 0, 0); // 6:00 PM today

    return { startDate, endDate };
  }

  if (range === "week") {
    // Start from the week's Sunday
    const startDate = startOfWeek(now, { weekStartsOn: 0 });
    startDate.setDate(startDate.getDate() - 1); // Move to Saturday before week starts
    startDate.setHours(19, 0, 0, 0); // 7:00 PM

    // End at the week's Saturday
    const endDate = endOfWeek(now, { weekStartsOn: 0 });
    endDate.setHours(18, 0, 0, 0); // 6:00 PM

    return { startDate, endDate };
  }

  throw new Error("Invalid range type");
}

export const formatMinutes = (input: number | string): TimeParts => {
  const minutes = typeof input === "string" ? parseInt(input, 10) : input;

  if (isNaN(minutes) || minutes < 0) {
    return { hrs: 0, mins: 0 };
  }

  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return { hrs, mins };
};

// Convert hours and minutes to decimal string
export function timeToDecimalString(hours: number, minutes: number) {
  const decimal = hours + minutes / 60;
  return decimal.toFixed(2); // string with 2 decimal places
}

// Convert decimal string to hours and minutes
export function decimalStringToTime(decimalString: string) {
  const decimal = parseFloat(decimalString);
  const hours = Math.floor(decimal);
  const minutes = Math.round((decimal - hours) * 60);
  return { hours, minutes };
}

export const getDurationInMinutes = (startDate: string, endDate: string) => {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  // difference in milliseconds → minutes
  return Math.round((end - start) / (1000 * 60));
};

export function getLastNDaysRange(days: number) {
  const now = new Date();

  return {
    startDate: startOfDay(subDays(now, days - 1)), // N days ago, 12:00 AM
    endDate: endOfDay(now), // today, 11:59:59 PM
  };
}
