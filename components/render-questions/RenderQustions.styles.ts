import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    title: {
      // color: theme.pallet.background,
    },
    inputContainer: {
      backgroundColor: theme.pallet.gray50,
      borderWidth: 0,
    },
    marginBottom: {
      marginBottom: ss(10),
    },
    // input: { color: theme.pallet.black },
  });
};
