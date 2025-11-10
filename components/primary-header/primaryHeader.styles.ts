import { StyleSheet } from "react-native";
import { ss, Theme } from "@/theme";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 12,
    },
    leftSection: {
      flex: 1,
      alignItems: "flex-start",
    },
    centerSection: {
      flex: 2,
      alignItems: "center",
    },
    rightSection: {
      flex: 1,
      alignItems: "flex-end",
    },
    backButton: {
      width: ss(44),
      height: ss(44),
      justifyContent: "center",
      alignItems: "center",
      borderColor: theme.pallet.secondaryBackground,
      backgroundColor: theme.pallet.secondaryBackground,
      borderRadius: 10000,
    },
    title: {
      fontSize: ss(theme.fontSize.medium),
      lineHeight: ss(theme.lineHeight.largeLt),
      fontFamily: theme.font.primarySemiBold,
      color: theme.pallet.text,
      textAlign: "center",
    },
    btnContainer: {
      width: ss(80),
      paddingVertical: ss(12),
    },
  });
