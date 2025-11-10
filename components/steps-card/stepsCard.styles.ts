import { ss, Theme } from "@/theme";
import { Platform, StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    card: {
      paddingVertical: 4,
      borderRadius: ss(30),
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    leftInfo: { marginLeft: 10, flex: 1 },

    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 4,
    },
    editIcon: {
      paddingLeft: 10,
    },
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
      marginBottom:
        Platform.OS === "android" ? insets.bottom + ss(30) : insets.bottom,
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      borderColor: theme.pallet.secondaryBackground,
      borderRadius: 8,
      marginBottom: 6,
      gap: ss(20),
    },
    inputContainer: {
      paddingVertical: 10,
      marginBottom: 20,
      flex: 1,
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
    customSleepFieldContainer: { flex: 1, gap: ss(20) },
  });
};
