import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    mainContainer: { marginTop: 20, flex: 1 },
    scrollContainer: { flex: 1 },
    title: { marginVertical: 8 },
    container: { marginBottom: 12 },
    bottomContainer: {
      marginTop: "auto",
      paddingVertical: 10,
      backgroundColor: theme.pallet.background,
    },
    deleteAccountContainer: {
      marginTop: 20,
      paddingVertical: 10,
      backgroundColor: theme.pallet.background,
    },
    deleteButton: {
      backgroundColor: theme.pallet.error,
      borderColor: theme.pallet.error,
    },
    deleteButtonText: {
      color: theme.pallet.white,
    },
  });
};
