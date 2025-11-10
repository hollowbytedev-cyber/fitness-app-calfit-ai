import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    gradientBorder: {
      padding: 1,
      borderRadius: 12,
      marginBottom: ss(4),
      // height: ss(50),
    },
    innerWrapper: {
      borderRadius: 11, // Slightly smaller than border radius
      paddingHorizontal: ss(12),
      paddingVertical: ss(15),
      backgroundColor: theme.pallet.inputBg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      // backgroundColor: theme.pallet.mercury,
      // height: ss(48), // Slightly smaller than container
    },
    selectedInnerWrapper: {
      borderColor: theme.pallet.gray100, // Subtle selected state
      backgroundColor: theme.pallet.mercury,
    },
    title: {
      color: theme.pallet.text,
      fontSize: ss(theme.fontSize.medium),
    },
    subtitle: {
      fontSize: ss(theme.fontSize.mediumLt),
      fontFamily: theme.font.primary,
      color: theme.pallet.subText,
      marginTop: 6,
    },
    selectedText: {
      // color: theme.pallet.white,
      // fontFamily: theme.font.primarySemiBold,
    },
    selectedSubText: {
      fontSize: ss(theme.fontSize.mediumLt),
      fontFamily: theme.font.primary,
    },
    selectedIndicator: {
      width: ss(4),
      height: "80%",
      borderRadius: ss(2),
      overflow: "hidden",
      marginLeft: ss(8),
    },
    gradientIndicator: {
      flex: 1,
    },

    contentWrapper: {
      flex: 1,
      flexDirection: "row", // or row-reverse if using image on right
      alignItems: "center", // this aligns children vertically
    },
    image: {
      height: ss(42),
      width: ss(53),
      marginHorizontal: ss(8),
    },
    bigImage: {
      height: ss(90),
      width: ss(120),
      marginHorizontal: ss(8),
    },
    textWrapper: {
      flex: 1,
    },
    flexLeft: {
      flexDirection: "row",
    },
    flexRight: {
      flexDirection: "row-reverse",
    },
    rightText: {
      color: theme.pallet.text,
      fontSize: ss(theme.fontSize.medium),
      marginLeft: ss(10),
      fontFamily: theme.font.primary,
    },
    boldTitle: {
      fontFamily: theme.font.primaryBold,
    },
  });
};
