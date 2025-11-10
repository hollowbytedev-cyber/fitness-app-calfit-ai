import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      justifyContent: "center",
      alignItems: "center",
    },
    fullScreen: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: theme.pallet.background,
      zIndex: 999,
    },
  });
};
