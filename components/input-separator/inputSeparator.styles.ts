import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      height: ss(theme.spacing.v._2xSmall),
    },
  });
};
