import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
      },
      image: {
        width: "100%",
        height: "100%",
      },
  });
};
