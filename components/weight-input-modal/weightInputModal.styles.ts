import { ss, Theme } from "@/theme";
import { Platform, StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    container: {
      width: "95%",
      maxWidth: 350,
    },
    modalContent: {
      backgroundColor: theme.pallet.white,
      borderRadius: 12,
      padding: 20,
    },
    title: {
      marginBottom: 20,
    },
    input: {
      marginBottom: 20,
    },
    buttons: {
      flexDirection: "row",
      marginTop: 16,
      gap: 10,
    },
    cancelButton: {
      flex: 1,
      backgroundColor: theme.pallet.white,
    },
    cancelButtonTxt: {
      color: theme.pallet.black,
    },
    submitButton: {
      flex: 1,
    },
  });
