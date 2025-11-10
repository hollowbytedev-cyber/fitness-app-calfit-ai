import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    outerContainer: {
      width: "100%",
      flexDirection: "column",
    },
    container: {
      width: "100%",
      overflow: "hidden",
      backgroundColor: theme.pallet.gray50,
    },
    progress: {
      // Will be animated
    },
    textContainer: {
      alignSelf: "flex-end",
      //   marginTop: theme.spacing.xxs,
      //   color: theme.colors.text,
      //   fontSize: theme.typography.size.s,
    },
  });
};
