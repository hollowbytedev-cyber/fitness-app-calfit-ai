import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.pallet.lightGray,
    },
    cardContainer: {
      marginBottom: 12,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      backgroundColor: theme.pallet.background,
    },
    iconContainer: {
      backgroundColor: theme.pallet.lightPurple,
    },
    timeIconContainer: { backgroundColor: theme.pallet.green, padding: ss(8) },
    title: {
      marginTop: ss(2),
    },
    scrollContainer: { flex: 1 },
    contentContainer: { paddingBottom: 100 },
    renderItem: { flex: 1 },
    emptyTitle: { fontSize: ss(theme.fontSize.medium), textAlign: "center" },
    emptyContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
  });
};
