// src/components/workout-calendar/WorkoutCalendar.tsx
import React, { useMemo } from "react";
import { TouchableOpacity, View } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useTheme, useThemedStyle, ss } from "@/theme";
import { SVG } from "@/assets/svg/RootSVG";
import { CustomText } from "@/components/custom-text/CustomText";
import { styleProvider } from "./workoutCalendar.styles";
import { CustomView } from "../custom-view/CustomView";

// Set up the custom locale only once
LocaleConfig.locales["custom"] = {
  monthNames: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  monthNamesShort: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  dayNames: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  dayNamesShort: ["S", "M", "T", "W", "T", "F", "S"],
};
LocaleConfig.defaultLocale = "custom";

type WorkoutCalendarProps = {
  workoutDays: string[]; // e.g., ["2025-06-02", "2025-06-05"]
  onPress?: (date: string) => void;
};

export const WorkoutCalendar = React.memo(
  ({ workoutDays, onPress }: WorkoutCalendarProps) => {
    const theme = useTheme();
    const styles = useThemedStyle(styleProvider);
    console.log("workoutDays", workoutDays);
    const markedDates = useMemo(() => {
      return workoutDays.reduce((acc, dateStr) => {
        acc[dateStr] = {
          marked: true,
          customStyles: { container: {}, text: {} },
        };
        return acc;
      }, {} as Record<string, any>);
    }, [workoutDays]);

    return (
      <Calendar
        renderHeader={() => null}
        renderArrow={() => null}
        theme={{
          textSectionTitleColor: theme.pallet.text,
          textDayHeaderFontSize: ss(16),
          textDayHeaderFontWeight: "bold",
          textHeaderFontColor: theme.pallet.text,
        }}
        style={styles.container}
        markingType={"custom"}
        markedDates={markedDates}
        dayComponent={({ date, state }) => {
          const isWorkoutDay = markedDates[date.dateString];
          return (
            <TouchableOpacity
              style={styles.dayContainer}
              onPress={() => onPress?.(date)}
            >
              <CustomText
                style={[
                  styles.dayText,
                  state === "disabled" && styles.disabledText,
                ]}
              >
                {date.day}
              </CustomText>
              {isWorkoutDay && <SVG.DumbellIcon />}
            </TouchableOpacity>
          );
        }}
      />
    );
  }
);
