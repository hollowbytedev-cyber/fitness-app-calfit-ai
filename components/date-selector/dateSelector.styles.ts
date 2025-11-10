import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    dateSelector: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginTop: ss(1),
    },
    dateNavButton: {
      width: ss(30),
      height: ss(30),
      alignItems: "center",
      justifyContent: "center",
      borderRadius: ss(20),
      backgroundColor: theme.pallet.background,
      marginHorizontal: ss(10),
      borderWidth: 1,
      borderColor: theme.pallet.border,
    },
    dateButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingLeft: ss(10),
      paddingRight: ss(6),
      paddingVertical: ss(8),
    },
    dateButtonText: {
      fontSize: ss(16),
      fontWeight: "600",
      color: "#000",
    },
    dateIcon: {
      marginLeft: ss(8),
    },
  });
};
