import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      marginTop: 8,
      paddingHorizontal: 16,
    },
    title: {
      paddingVertical: 20,
    },
    confirmBtn: {
      marginTop: "auto",
      marginBottom: insets.bottom + 5,
    },
  });
};
