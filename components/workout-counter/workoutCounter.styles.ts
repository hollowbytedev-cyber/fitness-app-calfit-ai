import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    counterContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderRadius: 12,
      padding: 17,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      // backgroundColor: theme.pallet.oldCard,
    },
    counterButton: {
      backgroundColor: "transparent",
      width: 25,
      height: 25,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 10,
      borderWidth: 0,
      marginHorizontal: 10,
      padding: 1,
    },
    counterText: {
      fontFamily: theme.font.primarySemiBold,
      minWidth: 80, // Ensure consistent width
      textAlign: "center",
      color: theme.pallet.text,
    },
    input: {
      borderBottomWidth: 1,
      borderBottomColor: theme.pallet.border,
      padding: 4,
      textAlign: "center",
    },
    label: {
      marginBottom: 8,
    },
  });
};
