import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {},
    calendarStrip: {
      height: ss(50),
      width: "100%",
      // paddingTop: ss(20),
      // paddingBottom: ss(10),
    },
    selectedDayContainer: {
      backgroundColor: "#000",
      borderRadius: ss(24),
      paddingHorizontal: ss(14),
      paddingVertical: ss(6),
      justifyContent: "center",
      alignItems: "center",
    },
    defaultDayContainer: {
      paddingHorizontal: ss(14),
      paddingVertical: ss(6),
      justifyContent: "center",
      alignItems: "center",
    },
    selectedDayText: {
      color: theme.pallet.white,
      fontWeight: "600",
    },
    defaultDayText: {
      color: theme.pallet.secondaryBackground,
    },
    contentContainer: {
      marginTop: 10,
    },
    highlightDateNumberStyle: {
      color: theme.pallet.white,
      fontSize: ss(theme.fontSize.medium),
      fontFamily: theme.font.primarySemiBold,
      paddingHorizontal: 12,
      borderRadius: 130,
      backgroundColor: theme.pallet.secondaryBackground,
    },

    dateNumberStyle: {
      fontSize: ss(theme.fontSize.medium),
      fontFamily: theme.font.primarySemiBold,
    },
  });
};
