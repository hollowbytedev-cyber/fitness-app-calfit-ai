import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    checkableContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
  });
};
