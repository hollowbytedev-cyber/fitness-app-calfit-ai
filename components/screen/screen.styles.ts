import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.pallet.background,
    },
    screenSpacing: {
      paddingHorizontal: theme.size.screenHorizontalPadding,
    },
  });
};
