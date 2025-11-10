import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    goalText: {
      marginTop: 16,
      fontSize: ss(theme.fontSize.mediumLt),
      fontFamily: theme.font.primarySemiBold,
    },
    value: {
      marginRight: 2,
      fontSize: ss(theme.fontSize.largeLt),
      lineHeight: ss(theme.lineHeight.medium),
      marginTop: 4,
    },
    valueContainer: {
      // justifyContent: "center",
    },
  });
};
