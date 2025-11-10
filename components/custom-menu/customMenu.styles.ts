// customMenu.styles.ts
import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    triggerContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 10,
      backgroundColor: theme.pallet.card,
      borderRadius: 8,
      minWidth: 150,
      paddingVertical: 20,
    },
    selectedText: {
      fontSize: 16,
      color: theme.pallet.text, // use your themed text color
      flex: 1,
    },
  });
};
