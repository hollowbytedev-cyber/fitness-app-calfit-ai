import { StyleSheet } from "react-native";
import { ss, Theme } from "@/theme";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    sheetHeader: {
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: ss(4),
      marginBottom: ss(8),
    },
    sheetTitle: {
      marginTop: ss(6),
      marginBottom: ss(8),
      textAlign: "left",
    },
    innerWrapper: {
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: theme.pallet.inputBg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      height: ss(45),
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      marginBottom: ss(12),
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      paddingRight: 10,
      marginLeft: 12,
      color: theme.pallet.text,
    },
    filterChipsContainer: {
      marginBottom: ss(16),
    },
    selectItem: {
      marginBottom: ss(8),
    },
    sheetSubtitle: {
      marginTop: ss(4),
      marginBottom: ss(16),
    },
  });
