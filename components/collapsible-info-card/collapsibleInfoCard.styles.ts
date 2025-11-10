import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: ss(4),
      shadowColor: theme.pallet.black,
      shadowOpacity: 0.05,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
    },
    container: {
      borderRadius: 8,
      borderWidth: 1,
      padding: 12,
      borderColor: theme.pallet.gray50,
    },
    paragraph: {
      lineHeight: 20,
      marginBottom: 12, // space between paragraphs
      marginRight: 12,
    },
    content: { marginTop: 20 },
  });
};
