import { StyleSheet } from "react-native";
import { ss, Theme } from "@/theme";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingTop: ss(16),
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
    },
    headerRow: {
      borderBottomWidth: 1,
      borderBottomColor: theme.pallet.gray50,
    },
    headerText: {
      flex: 1,
      textAlign: "center",
      width: "25%",
    },
    premiumPlusHeader: {
      backgroundColor: theme.pallet.lightBlue,
      paddingVertical: ss(12),
    },
    borderTopRadius: {
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    dash: {
      fontSize: 18,
      color: theme.pallet.gray200,
    },
    plus: { color: theme.pallet.orange },
  });
