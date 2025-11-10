import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.pallet.background,
      marginHorizontal: theme.size.screenHorizontalPadding,
      marginTop: insets.top,
    },
    progressBar: {
      padding: 40,
    },
    title: {
      lineHeight: ss(theme.fontSize._4xLargeLt),
      padding: 4,
      marginBottom: 10,
    },
    textQuestionTitle: {
      marginBottom: 6,
      lineHeight: ss(theme.lineHeight.small),
    },
    bottomContainer: {
      marginTop: "auto",
      marginBottom: 12,
      marginHorizontal: theme.size.screenHorizontalPadding,
    },
    marginBottom: { marginTop: 20 },
    horizontalPadding: {
      paddingHorizontal: 20,
    },

    imageWrapper: {
      alignItems: "center",
      justifyContent: "center",
    },
    imageContainer: {
      position: "relative",
      borderRadius: 10,
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
    },
    phoneImage: {
      width: ss(300),
      height: ss(450),
      zIndex: 1,
    },

    watchImage: {
      position: "absolute",
      width: ss(150),
      height: ss(199),
      right: ss(-7.5),
      bottom: ss(6),
      zIndex: 2,
    },
    skip: {
      color: theme.pallet.skip,
      fontSize: theme.fontSize.medium,
      textDecorationLine: "none",
      fontFamily: theme.font.primarySemiBold,
    },
    marginTop: {
      marginTop: 8,
    },
    innerContainer: {},
    paddingBottom: { paddingBottom: ss(80) },
    daysContainer: { textAlign: "center" },
  });
};
