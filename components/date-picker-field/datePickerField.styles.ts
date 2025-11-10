import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    leftTitle: {
      fontFamily: theme.font.primarySemiBold,
    },
    label: { marginBottom: 8 },
  });
};
