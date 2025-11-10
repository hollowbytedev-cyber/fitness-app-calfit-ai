import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      padding: 16,
      borderRadius: 16,
      backgroundColor: theme.pallet.background,
      marginBottom: 12,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",

      padding: 16,
      borderRadius: 16,
      backgroundColor: theme.pallet.background,
      marginBottom: 12,
    },
    textContainer: {
      marginLeft: 12,
      flex: 1,
    },
    title: {
      marginLeft: 12,
      marginTop: 8,
      marginBottom: 4,
      color: theme.pallet.text,
    },
    description: {
      color: theme.pallet.subText,
    },
    strikeThrough: {
      textDecorationLine: "line-through",
    },
  });
};
