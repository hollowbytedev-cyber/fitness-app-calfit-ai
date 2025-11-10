import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    cardContainer: {
      marginBottom: 12,
      padding: ss(8),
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
  });
};
