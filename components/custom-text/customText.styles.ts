import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    color: {
      color: theme.pallet.text,
    },
    default: {
      fontSize: ss(theme.fontSize.medium),
      lineHeight: ss(theme.fontSize.largeLt),
      fontFamily: theme.font.primary,
    },
    defaultSemiBold: {
      fontSize: ss(theme.fontSize.medium),
      lineHeight: ss(theme.fontSize.largeLt),
      fontFamily: theme.font.primarySemiBold,
    },
    bigTitle: {
      fontSize: ss(theme.fontSize._5xLarge),
      lineHeight: ss(theme.fontSize._6xLargeLt),
      fontFamily: theme.font.primaryExtraBold,
    },
    title: {
      fontSize: ss(theme.fontSize._1xLarge),
      lineHeight: ss(theme.lineHeight._1xLarge),
      fontFamily: theme.font.primarySemiBold,
    },
    subtitle: {
      fontSize: ss(theme.fontSize._1xLargeLt),
      lineHeight: ss(theme.fontSize._2xLargeLt),
      fontFamily: theme.font.primaryBold,
    },
    link: {
      fontSize: ss(theme.fontSize.medium),
      lineHeight: ss(theme.fontSize.largeLt),
      fontFamily: theme.font.primary,
      color: theme.pallet.link,
    },
    subtext: {
      fontSize: ss(theme.fontSize.medium),
      lineHeight: ss(theme.fontSize.largeLt),
      fontFamily: theme.font.primaryLight,
      color: theme.pallet.subText,
    },
    textCenter: {
      textAlign: "center",
    },
    textRight: {
      textAlign: "right",
    },
    underlineText: {
      textDecorationLine: "underline",
    },
    secondaryDefault: {
      fontSize: ss(theme.fontSize.largeLt),
      lineHeight: ss(theme.fontSize.large),
      fontFamily: theme.font.primary,
    },
    textBlack: {
      color: theme.pallet.black,
    },
    grayText: {
      color: theme.pallet.subText,
    },
    whiteText: {
      color: theme.pallet.white,
    },
    greenText: {
      color: theme.pallet.aquaGreen,
    },
    smallText: {
      fontSize: ss(theme.fontSize.small),
    },
    extraSmallText: {
      fontSize: ss(theme.fontSize.smallLt),
    },
    boldText: { fontFamily: theme.font.primaryBold },
    semiBoldText: { fontFamily: theme.font.primarySemiBold },
    defaultText: { fontFamily: theme.font.primary },
    mediumText: {
      fontSize: ss(theme.fontSize.mediumLt),
    },
    primaryText: {
      color: theme.pallet.primaryBtn,
    },
  });
};
