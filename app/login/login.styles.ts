import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.pallet.background,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      paddingTop: insets.top,
    },
    title: { marginTop: 30, marginBottom: 4 },
    inputContainer: {
      flex: 1,
      marginTop: 30,
      marginBottom: 10,
    },
    input: {
      marginTop: 12,
    },
    forgetPassword: { marginTop: 10, marginBottom: 20 },
    bottomContainer: { marginTop: "auto", paddingBottom: 10 },
    btnContainer: { backgroundColor: theme.pallet.gray, borderWidth: 0 },
  });
};
