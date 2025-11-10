import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    title: {
      marginTop: ss(80),
      marginHorizontal: theme.size.screenHorizontalPadding,
      fontSize: ss(theme.fontSize._4xLarge),
      lineHeight: ss(theme.lineHeight._6xLarge),
    },
    subTitle: {
      fontSize: ss(theme.fontSize._1xLargeLt),
      lineHeight: ss(theme.lineHeight.largeLt),
      paddingHorizontal: ss(40),
      marginTop: ss(6),
      marginBottom: ss(20),
    },
    subLine: {
      marginVertical: ss(20),
    },
    desc: {
      marginVertical: ss(10),
    },
    points: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: ss(10),
    },
    icon: {
      marginRight: ss(6),
    },
  });
