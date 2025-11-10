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
    pillContainer: {
      paddingVertical: ss(2),
      paddingHorizontal: ss(10),
      marginRight: ss(2),
      maxWidth: "38%",
    },

    container: {
      paddingVertical: ss(16),
      borderRadius: 12,
    },

    headerRow: {
      borderBottomWidth: 1,
      paddingBottom: 4,
      borderColor: theme.pallet.gray50,
    },
    cell: {
      // flex: 1,
      backgroundColor: "red",
    },
    headerText: {
      fontWeight: "bold",
    },
    status: {
      color: theme.pallet.aquaGreen,
      fontWeight: "600",
    },
    tableContent: {
      flex: 1,
      marginTop: ss(12),
    },
    scrollTitle: {
      width: "60%",
    },
    pillText: {
      fontSize: ss(theme.fontSize.small),
    },
    missedStyle: {
      color: theme.pallet.paleRed,
    },
  });
};
