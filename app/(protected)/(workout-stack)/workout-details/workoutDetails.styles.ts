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
    },
    scrollContainer: {
      marginTop: 20,
      height: ss(630),
    },
    cardContainer: { marginBottom: 12 },
  });
};
