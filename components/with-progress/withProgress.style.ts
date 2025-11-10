import { StyleSheet } from "react-native";
import { ss, Theme } from "theme";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      justifyContent: "center",
    },
  });
};
