import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    scrollContainer: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingBottom: 20,
    },
    mainContainer: {
      flex: 1,
      paddingTop: 20,
    },
    warningContainer: {
      backgroundColor: theme.pallet.lightOrange,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
      borderLeftWidth: 4,
      borderLeftColor: theme.pallet.orange,
    },
    warningTitle: {
      color: theme.pallet.orange,
      marginBottom: 8,
      fontSize: 18,
      fontWeight: "bold",
    },
    warningText: {
      color: theme.pallet.text,
      marginBottom: 12,
      lineHeight: 20,
    },
    warningList: {
      marginLeft: 8,
    },
    warningListItem: {
      color: theme.pallet.text,
      marginBottom: 4,
      lineHeight: 18,
    },
    formContainer: {
      flex: 1,
    },
    inputContainer: {
      marginBottom: 20,
    },
    dropdownContainer: {
      marginBottom: 20,
    },
    dropdownLabel: {
      marginBottom: 8,
      color: theme.pallet.text,
    },
    required: {
      color: theme.pallet.error,
    },
    dropdown: {
      marginTop: 8,
    },
    buttonContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: "auto",
      paddingVertical: 20,
      gap: 12,
    },
    cancelButton: {
      flex: 1,
      backgroundColor: theme.pallet.gray,
      borderColor: theme.pallet.gray,
    },
    cancelButtonText: {
      color: theme.pallet.text,
    },
    deleteButton: {
      flex: 1,
      backgroundColor: theme.pallet.error,
      borderColor: theme.pallet.error,
    },
    deleteButtonText: {
      color: theme.pallet.white,
    },
  });
};
