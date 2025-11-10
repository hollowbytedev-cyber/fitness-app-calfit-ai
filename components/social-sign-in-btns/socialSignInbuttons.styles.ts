import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    button: {
      flexDirection: "row",
      alignItems: "center",
      // justifyContent: "center",
      paddingVertical: ss(14),
      paddingHorizontal: 16,
      borderRadius: 8,
      borderWidth: 1,
      marginVertical: 8,
    },
    content: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      // backgroundColor: "red",
      flex: 1,
    },
    icon: {
      marginRight: 12,
    },
    text: {
      fontSize: 16,
      fontWeight: "500",
      marginLeft: ss(-10),
    },
    googleTextColor: {
      color: theme.pallet.black,
    },
    appleTextColor: {
      color: theme.pallet.white,
    },
    googleContainer: {
      backgroundColor: theme.pallet.white,
      borderWidth: 1,
      borderRadius: theme.size.buttonBorderRadius,
      borderColor: theme.pallet.subText,
    },
    appleContainer: {
      backgroundColor: theme.pallet.black,
      borderRadius: theme.size.buttonBorderRadius,
    },
    disabledContainer: { opacity: 0.8 },
  });
};
