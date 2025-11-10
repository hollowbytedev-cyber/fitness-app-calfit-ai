import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      padding: 20,
      flex: 1,
    },
    label: {
      marginBottom: 20,
      fontFamily: theme.font.primarySemiBold,
    },
    saveButton: {
      marginTop: "auto",
      marginBottom: insets.bottom,
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      borderColor: theme.pallet.secondaryBackground,
      borderRadius: 8,
      paddingVertical: 10,
      marginBottom: 20,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: theme.pallet.text,
      fontFamily: theme.font.primary,
    },
    unit: {
      marginLeft: 8,
      fontSize: 16,
      color: theme.pallet.gray,
      fontFamily: theme.font.primary,
    },
    textInput: {
      padding: 12,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      fontSize: 16,
      flex: 1,
      backgroundColor: theme.pallet.inputBg,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 12,
    },
  });
};
