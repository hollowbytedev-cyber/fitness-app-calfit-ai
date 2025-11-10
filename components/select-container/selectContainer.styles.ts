import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    gradientBorder: {
      padding: 1,
      borderRadius: 12,
      // marginBottom: 4,
    },
    noGradientWrapper: {
      borderRadius: 12,
      backgroundColor: theme.pallet.background,
      // marginBottom: 4,
    },
    innerWrapper: {
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: theme.pallet.inputBg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      height: ss(50),
    },
    title: {
      color: theme.pallet.text,
      flex: 1,
    },
    rightSide: {
      flexDirection: "row",
      alignItems: "center",
    },
    rightLabel: {
      fontSize: ss(theme.fontSize.mediumLt),
      marginRight: 6,
    },
    iconWrapper: {
      paddingLeft: 6,
    },
    error: {
      marginLeft: 6,
    },
    disableGradientInnerWrapper: {
      // backgroundColor: theme.pallet.oldCard,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
    },
    disabled: { opacity: 0.5 },
    lockOverlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    blur: {
      borderRadius: 12,
      opacity: 0.7,
    },
    textWrapper: {
      flex: 1,
      justifyContent: "center",
    },
    centerText: {
      // marginTop: ss(8),
    },
    iconText: { marginLeft: 10 },
  });
};
