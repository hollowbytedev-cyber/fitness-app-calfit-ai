import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 999,
      backgroundColor: theme.pallet.background,
      alignSelf: "flex-start",
    },
    label: {
      color: theme.pallet.text,
      fontSize: ss(theme.fontSize.mediumLt),
      fontFamily: theme.font.primarySemiBold,
    },
    icon: {
      marginRight: 6,
    },
    disabled: {
      opacity: 0.5,
    },
  });
};
