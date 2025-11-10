import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    gradientBorder: {
      padding: 2,
      borderRadius: 16,
      width: width * 0.9,
      alignSelf: "center",
    },
    container: {
      backgroundColor: "#fff",
      borderRadius: 14,
      padding: 16,
      flexWrap: "wrap",
      flexDirection: "row",
      justifyContent: "space-between",
    },
    row: {
      width: "48%",
      marginBottom: 16,
    },
    label: {
      color: "#6e6e6e",
      fontSize: 14,
    },
    value: {
      fontWeight: "bold",
      fontSize: 16,
      color: "#000",
      marginTop: 2,
    },
  });
};
