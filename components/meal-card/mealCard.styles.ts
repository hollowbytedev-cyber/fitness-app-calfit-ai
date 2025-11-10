import { ss, Theme } from "@/theme";
import { StyleSheet, Platform } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: { marginTop: ss(20) },
    foodCard: {
      // padding: theme.size.screenHorizontalPadding,
      paddingTop: ss(20),
      borderRadius: ss(16),
      marginTop: ss(20),
      borderWidth: 1,
      borderColor: theme.pallet.gray,
      backgroundColor: theme.pallet.background,
      ...Platform.select({
        ios: {
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 6,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    desc: {
      lineHeight: theme.lineHeight.small,
      marginTop: ss(4),
    },
    addFoodBtn: {
      marginTop: ss(24),
      alignSelf: "flex-start",
      width: "100%",
      paddingVertical: 8,
      // padding: theme.size.screenHorizontalPadding,
    },
    image: {
      height: ss(145),
      width: ss(152),
      borderRadius: ss(8),
    },
    imageContainer: {
      marginTop: ss(20),
      alignItems: "center",
      flex: 1,
    },
    titleContainer: {
      marginBottom: ss(8),
      borderBottomColor: theme.pallet.gray,
      // borderBottomWidth: 1,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      paddingBottom: ss(8),

      //   backgroundColor: "red",
    },
    childrenContainer: {
      paddingHorizontal: theme.size.screenHorizontalPadding,
      paddingBottom: ss(theme.size.screenHorizontalPadding),
    },
  });
};
