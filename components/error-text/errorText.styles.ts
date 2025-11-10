import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    errorText: {
      color: theme.pallet.error,
      fontSize: theme.fontSize.medium,
    },
  });
};
