import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    actionText: {
      color: theme.pallet.white,
      marginTop: 4,
    },
    rightAction: {
      alignItems: "center",
      flex: 1,
      justifyContent: "center",
      backgroundColor: theme.pallet.error,
    },
    container: { minWidth: "100%" },
  });
};
