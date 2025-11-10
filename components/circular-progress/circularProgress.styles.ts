import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      //   marginTop: 333,
    },
    label: {
      position: "absolute",
      alignItems: "center",
    },
    valueText: {
      fontSize: 22,
      fontWeight: "600",
      color: "#000",
    },
    labelText: {
      fontSize: 14,
      color: "#999",
    },
    title: {
      lineHeight: ss(theme.lineHeight.largeLt),
    },
  });
};
