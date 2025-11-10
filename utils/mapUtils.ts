import {
  format,
  parseISO,
  subMonths,
  isAfter,
  getYear,
  getMonth,
} from "date-fns";

export const mapBooleanOptions = (
  options?: any[],
  numberOfColumns?: number
) => {
  return (
    options?.map(({ label, value, ...rest }) => ({
      key: value,
      title: label,
      numberOfColumns,
      ...rest,
    })) ?? []
  );
};

type Entry = {
  _id: string;
  user_id: string;
  current_weight: number;
  created_at: string;
};

type ChartPoint = {
  value: number;
  label: string;
};

export function transformWeightData(apiData: Entry[], range = "1M") {
  // 1. Extract and sort all daily summaries (newest first)
  const dailySummaries = apiData.daily_summary.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  let selectedEntries = [];

  // 2. Handle different ranges
  switch (range) {
    //--- Case 1: 1 Month (6 entries = latest 6 daily records) ---
    case "1M":
      selectedEntries = dailySummaries.slice(0, 6).map((day) => ({
        value: day.latest_weight,
        label: new Date(day.date).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
        }), // "14/07"
      }));
      break;

    //--- Case 2: 3 Months (6 entries = 2 per month) ---
    case "3M":
      const monthlyGroups3M = {};
      dailySummaries.forEach((day) => {
        const date = new Date(day.date);
        const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

        if (!monthlyGroups3M[monthKey]) {
          monthlyGroups3M[monthKey] = [];
        }
        monthlyGroups3M[monthKey].push(day);
      });

      // Pick 2 most recent entries per month (for 3 months)
      Object.keys(monthlyGroups3M)
        .slice(0, 3)
        .forEach((monthKey) => {
          const monthEntries = monthlyGroups3M[monthKey]
            .slice(0, 2)
            .map((entry) => ({
              value: entry.latest_weight,
              label: new Date(entry.date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "2-digit",
              }), // "14/05"
            }));
          selectedEntries.push(...monthEntries);
        });
      break;

    //--- Case 3: 6 Months (6 entries = 1 per month) ---
    case "6M":
      const monthlyGroups6M = {};
      dailySummaries.forEach((day) => {
        const date = new Date(day.date);
        const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

        // Store only the latest entry per month
        if (!monthlyGroups6M[monthKey]) {
          monthlyGroups6M[monthKey] = {
            value: day.latest_weight,
            label: new Date(day.date).toLocaleDateString("en-GB", {
              month: "short",
            }), // "Jul"
          };
        }
      });

      // Get last 6 months (fill missing with null)
      selectedEntries = Array.from({ length: 6 }, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

        return (
          monthlyGroups6M[monthKey] || {
            value: null,
            label: date.toLocaleDateString("en-GB", { month: "short" }),
          }
        );
      }).reverse(); // Oldest first
      break;
  }

  // 3. Ensure exactly 6 entries (pad with null if needed)
  while (selectedEntries.length < 6) {
    selectedEntries.unshift({ value: null, label: "" });
  }

  return selectedEntries.slice(0, 6); // Final 6-point output
}
