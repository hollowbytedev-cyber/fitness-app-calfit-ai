import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.pallet.gray50,
      paddingVertical: 10,
      paddingHorizontal: 16,
      justifyContent: "flex-end",
      alignItems: "flex-end",
      borderTopWidth: 1,
      borderColor: theme.pallet.white,
    },
    doneText: {
      color: "#007AFF",
      fontSize: 16,
      fontWeight: "600",
    },
  });
};
