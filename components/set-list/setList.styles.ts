import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      padding: 10,
    },
    headerRow: {
      flexDirection: "row",
      marginBottom: 8,
      alignItems: "flex-end",
      paddingHorizontal: 0,
      paddingRight: ss(36),
    },
    header: {
      fontWeight: "bold",
      textAlign: "center",
      fontSize: 14,
    },
    headerSet: {
      width: 50,
      marginLeft: 0,
    },
    headerReps: {
      flex: 1,
      marginLeft: ss(8),
    },
    headerWeight: {
      flex: 1,
      marginLeft: ss(8),
      paddingLeft: ss(12),
    },
    setNumber: {
      width: 50,
      textAlign: "center",
      fontWeight: "500",
      marginRight: 0,
    },
    animationContainer: { flex: 1 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
      gap: ss(8),
    },

    inputBox: {
      backgroundColor: theme.pallet.gray50,
      paddingVertical: 8,
      paddingHorizontal: ss(10),
      borderRadius: 8,
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    inputText: {
      fontWeight: "500",
      textAlign: "center",
      width: "100%",
      fontSize: 14,
    },
    inputCompleted: {
      backgroundColor: theme.pallet.secondaryBackground,
    },
    inputTextCompleted: {
      color: theme.pallet.white,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 4,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: ss(4),
    },
    checkboxSelected: {
      borderColor: theme.pallet.success,
    },
    checkboxUnselected: {
      borderColor: theme.pallet.gray100,
    },
    checkmark: {
      color: theme.pallet.success,
      fontWeight: "bold",
    },
    addSet: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingRight: 10,
      backgroundColor: theme.pallet.gray50,
      borderRadius: 33,
      paddingVertical: 8,
      paddingHorizontal: 12,
      marginTop: 12,
      width: "30%",
    },

    deleteIcon: {
      marginTop: 8,
    },
    weight: { marginLeft: 50 },
    deleteContainer: { 
      marginTop: 10,
      justifyContent: "flex-start",
      gap: ss(4),
    },
    plusIcon: { marginRight: 4 },
    invalidInputBox: {
      borderWidth: 2,
      borderColor: theme.pallet.error,
    },
    footerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-evenly",
      gap: ss(8),
    }
  });
};
