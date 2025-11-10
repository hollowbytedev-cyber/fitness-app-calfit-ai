import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 20,
    },
    title: {
      marginBottom: 8,
    },
    subtitle: {
      marginBottom: 32,
      opacity: 0.8,
    },
    optionsContainer: {
      gap: 16,
    },
    optionContainer: {
      marginBottom: 0,
    },
  });
};
