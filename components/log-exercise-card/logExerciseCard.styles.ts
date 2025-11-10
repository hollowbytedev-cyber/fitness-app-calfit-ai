import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    cardContainer: {
      marginBottom: 12,
      padding: ss(12),
      borderRadius: 12,
      backgroundColor: theme.pallet.background,
      borderWidth: 1,
      borderColor: theme.pallet.gray50,
    },
    iconContainer: {
      marginRight: 12,
      backgroundColor: theme.pallet.gray50,
      padding: ss(10),
      borderRadius: ss(8),
    },
    title: {
      marginTop: ss(2),
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    date: { marginLeft: ss(6) },
    leftContainer: { marginRight: ss(16) },
    dateContainer: {
      marginTop: ss(10),
      marginBottom: ss(16),
      flexDirection: "row",
    },
    pillContainer: {
      paddingVertical: ss(2),
      paddingHorizontal: ss(10),
      marginRight: ss(2),
    },
    pillBlueContainer: {
      paddingVertical: ss(2),
      paddingHorizontal: ss(10),
      marginRight: ss(2),
      backgroundColor: theme.pallet.lightBlue,
    },
    pillsScroll: {
      maxWidth: "70%",
    },
  });
};
