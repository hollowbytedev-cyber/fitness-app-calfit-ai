import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    trigger: {
      padding: 12,
      borderWidth: 1,
      borderRadius: 8,
      minHeight: 50,
      justifyContent: "center",
    },
    sheetContainer: {
      flex: 1,
      padding: 16,
      backgroundColor: theme.pallet.background,
      marginBottom: insets.bottom
    },
    title: {
      fontSize: ss(theme.fontSize.large),
      lineHeight: ss(theme.lineHeight.mediumLt),
      fontWeight: "bold",
      marginBottom: 16,
      textAlign: "center",
    },
    searchContainer: {
      marginBottom: 16,
    },
    searchInput: {
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 8,
      padding: 8,
    },
    listContent: {
      flex: 1,
      paddingBottom: 16,
    },
    item: {
      marginBottom: 20,
    },
    leftTitle: {
      fontFamily: theme.font.primarySemiBold,
    },
    label: { marginBottom: 8 },
  });
};
