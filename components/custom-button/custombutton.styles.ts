import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    base: {
      borderRadius: theme.size.buttonBorderRadius,
      paddingVertical: ss(theme.size.buttonPaddingVertical),
      justifyContent: "center",
      alignItems: "center",
    },
    primary: {
      backgroundColor: theme.pallet.gray500,
    },
    primaryBtnText: {
      color: theme.pallet.whiteText,
      fontSize: ss(theme.fontSize.largeLt),
      lineHeight: ss(theme.lineHeight.small),
    },
    outline: {
      backgroundColor: theme.pallet.transparent,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      borderRadius: 42,
    },
    outlineBtnText: {
      color: theme.pallet.text,
      fontSize: ss(theme.fontSize.largeLt),
    },
    lightBgBtn: {
      backgroundColor: theme.pallet.lightBtn,
    },
    lightBgBtnText: {
      color: theme.pallet.primaryBtn,
      fontSize: ss(theme.fontSize.largeLt),
    },
    disabled: {
      opacity: 0.5,
    },
    loadingContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: ss(8), // Add some space between indicator and text
    },
    loadingText: {
      marginLeft: ss(8), // Space between indicator and text
    },
    contentContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    icon: {
      marginRight: theme.spacing.h._2xSmall, // for left icon
      marginLeft: theme.spacing.h._2xSmall, // for right icon
      // marginBottom: 8,
    },
  });
};
