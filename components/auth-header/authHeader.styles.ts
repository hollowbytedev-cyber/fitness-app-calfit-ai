import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 10,
      marginBottom: 10,
    },
    backButton: {
      width: ss(40),
      height: ss(40),
      borderRadius: 1000,
      borderWidth: 1,
      justifyContent: "center",
      alignItems: "center",
      borderColor: theme.pallet.circleStroke,
      backgroundColor: theme.pallet.secondaryBackground,
    },

    helpText: {
      textDecorationLine: "underline",
      fontSize: ss(theme.fontSize.mediumLt),
      color: theme.pallet.text,
    },
    centerContent: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    spacer: {
      width: ss(40),
    },
  });
};
