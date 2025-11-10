import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    container: { marginTop: 20 },
    flatListContainer: {
      borderWidth: 1,
      borderColor: theme.pallet.gray,
      borderRadius: ss(22),
      paddingVertical: 10,
      flex: 1, // Allow it to grow based on content
      maxHeight: ss(530), // Limit the maximum height if necessary
    },
    // item: { paddingHorizontal: 20, paddingVertical: 10 },
    emptyStateContainer: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
      padding: 20,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 20,
    },
    search: {
      marginTop: 10,
    },
    loadingContainer: {
      padding: 20,
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
    },

    item: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: theme.pallet.border,
      justifyContent: "space-between",
    },
    addBtnContainer: {
      position: "absolute",
      bottom: insets.bottom + ss(45),
      backgroundColor: theme.pallet.primaryBtn,
      flexWrap: "wrap",
      padding: 10,
      borderRadius: 16,
      right: theme.size.screenHorizontalPadding,
    },
    listHeaderContainer: {
      flexDirection: "row",
      paddingVertical: 10,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      alignItems: "center",
    },
    plusIcon: {
      marginRight: 10,
    },
  });
