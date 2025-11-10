import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    titleContainer: {
        marginBottom: 16,
    },
    title: {
        color: "#2062FF"
    }
  });
};
