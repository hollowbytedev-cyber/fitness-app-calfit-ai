import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollView: {
      flex: 1,
    },
    input: {
      // marginTop: 12,
    },
    inputContainer: {
      flex: 1,
      marginTop: 20,
      marginBottom: 10,
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
      marginTop: 12,
    },
    halfInput: {
      marginTop: 12,
      // flex: 1,
    },
    bottomContainer: {
      marginTop: "auto",
      paddingBottom: insets.bottom + 10,
      paddingTop: 6,
    },
  });
};
