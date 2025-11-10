// foodItem.styles.ts
import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    container: {
      padding: ss(2),
      marginVertical: ss(8),
      borderRadius: ss(8),
    },
    row: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
    },
    textContainer: {
      flex: 1,
      marginRight: ss(8), // spacing between text and calories
    },
  });
