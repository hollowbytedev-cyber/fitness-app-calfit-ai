import { ss, Theme } from "@/theme";
import { Platform, StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    container: {
      backgroundColor: "red",
      borderRadius: 20,
      justifyContent: "center",
    },
    button: {
      flex: 1,
      paddingVertical: 20,
    },
  });
