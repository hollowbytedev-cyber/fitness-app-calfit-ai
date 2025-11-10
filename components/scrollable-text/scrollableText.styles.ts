import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    scrollContainer: {
      flexGrow: 1,
    },
    text: {
      fontSize: 16,
      color: "#000",
    },
  });
};
