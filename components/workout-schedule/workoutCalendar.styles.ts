// src/components/workout-calendar/workoutCalendar.styles.ts
import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      borderWidth: 1,
      borderColor: theme.pallet.gray50,
      borderRadius: 12,
    },
    dayContainer: {
      alignItems: "center",
    },
    dayText: {
      color: theme.pallet.text,
    },
    disabledText: {
      color: "gray",
    },
  });
};
