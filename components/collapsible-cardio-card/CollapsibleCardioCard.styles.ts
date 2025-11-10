import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    container: {
      marginTop: 10,
    },
    innerContainer: { padding: 10, marginBottom: 10 },
    dayContainer: {
      marginBottom: 10,
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 10,
      padding: 10,
      overflow: "hidden",
    },
  });
};
