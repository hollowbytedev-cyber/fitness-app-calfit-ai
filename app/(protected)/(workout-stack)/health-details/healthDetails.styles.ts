import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    innerContainer: {
      flex: 1,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      backgroundColor: theme.pallet.gray10,
    },
    scrollContainer: {
      paddingBottom: ss(70),
    },
    cardContainer: { marginBottom: 12 },
    card: {
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.pallet.gray50,
      padding: ss(12),
      backgroundColor: theme.pallet.background,
    },
    desc: {
      lineHeight: ss(theme.lineHeight.smallLt),
    },
    title: {
      marginTop: ss(10),
    },
  });
};
