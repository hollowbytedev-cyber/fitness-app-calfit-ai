import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: { paddingHorizontal: ss(45) },
    title: {
      fontSize: ss(theme.fontSize._2xLarge),
      lineHeight: ss(theme.lineHeight._2xLarge),
    },
  });
};
