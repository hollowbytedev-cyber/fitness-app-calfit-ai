import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    smallProgressContainer: {
      marginTop: 4,
    },
    title: {
      lineHeight: ss(theme.lineHeight.small),
    },
  });
};
