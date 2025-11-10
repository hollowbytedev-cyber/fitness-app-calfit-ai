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
      alignItems: "center",
    },
    header: {
      fontWeight: "bold",
      width: ss(30),
      textAlign: "center",
    },
    duration: {
      flex: 1,
      fontWeight: "bold",
      textAlign: "center",
      marginLeft: ss(10),
      marginRight: ss(34),
    },
    setNumber: {
      width: ss(30),
      textAlign: "center",
    },

    row: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
      justifyContent: "space-between",
      flexWrap: "nowrap",
      paddingRight: 10,
    },

    inputBox: {
      backgroundColor: theme.pallet.gray50,
      paddingVertical: 8,
      paddingHorizontal: ss(10),
      borderRadius: 8,
      flex: 1,
      marginLeft: ss(10),
      alignItems: "center",
    },
    inputText: {
      fontWeight: "500",
      textAlign: "center",
      width: "100%",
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
      marginLeft: ss(10),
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
    },
    deleteIcon: {
      alignSelf: "flex-end",
      marginTop: 8,
    },
    weight: { marginLeft: 50 },
    deleteContainer: { marginTop: 10 },
    plusIcon: { marginLeft: 2, marginBottom: 2 },
    invalidInputBox: {
      borderWidth: 2,
      borderColor: theme.pallet.error,
    },
  });
};