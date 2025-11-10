import { StyleSheet } from "react-native";
import { ss, Theme } from "@/theme";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    title: {
      // fontSize: theme.fontSize.medium,
      // fontFamily: theme.font.primary,
      // lineHeight: ss(theme.lineHeight.small),
      marginBottom: ss(theme.spacing.v._3xSmallLt),
      // color: theme.pallet.text,
    },
    container: {
      flexDirection: "row",
    },
    asterisk: {
      // marginTop: ss(3),
      marginLeft: 3,
    },
  });
};
