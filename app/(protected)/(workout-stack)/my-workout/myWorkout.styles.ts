import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: theme.spacing.other.screenHorizontal,
    },
    tabContainer: {
      backgroundColor: "#F8F8F9",
      borderRadius: ss(14),
      marginVertical: ss(16),
      marginHorizontal: 0,
    },
    tabMover: {
      backgroundColor: theme.pallet.background,
      borderRadius: ss(10),
    },
    listContent: {
      flexGrow: 1,
      marginTop: ss(8),
      gap: ss(12),
    },
    workoutCard: {
      padding: ss(16),
      borderRadius: ss(16),
    },
    workoutHeader: {
      justifyContent: "space-between",
      marginBottom: ss(8),
    },
    workoutActions: {
      gap: ss(8),
    },
    scheduledBadge: {
      backgroundColor: "rgba(59, 130, 246, 0.1)",
      borderRadius: ss(8),
      padding: ss(12),
      marginTop: ss(8),
    },
    startButton: {
      backgroundColor: theme.pallet.text,
      borderRadius: ss(12),
      paddingVertical: ss(14),
      marginTop: ss(12),
    },
    historyCard: {
      padding: ss(16),
      borderRadius: ss(16),
    },
    historyHeader: {
      justifyContent: "space-between",
    },
    historyMeta: {
      alignItems: "flex-end",
    },
    footerContainer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: theme.spacing.other.screenHorizontal,
      paddingVertical: ss(16),
      backgroundColor: theme.pallet.background,
      borderTopWidth: 1,
      borderTopColor: theme.pallet.gray100,
    },
    footerButton: {
      backgroundColor: theme.pallet.text,
      borderRadius: ss(12),
      paddingVertical: ss(16),
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: ss(24),
    },
    modalContainer: {
      backgroundColor: theme.pallet.background,
      borderRadius: ss(16),
      padding: ss(24),
      width: "100%",
    },
    modalTitle: {
      marginBottom: ss(12),
      textAlign: "center",
    },
    modalButtonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: ss(24),
      gap: ss(12),
    },
    cancelButton: {
      flex: 1,
      backgroundColor: theme.pallet.gray100,
      borderRadius: ss(10),
      paddingVertical: ss(14),
    },
    deleteButton: {
      flex: 1,
      backgroundColor: "#EF4444",
      borderRadius: ss(10),
      paddingVertical: ss(14),
    },
    emptyStateContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    emptyStateText: {
      marginTop: ss(12),
      textAlign: "center",
    },
    emptyButton: {
      marginTop: ss(20),
      backgroundColor: theme.pallet.text,
      borderRadius: ss(12),
      paddingVertical: ss(14),
      paddingHorizontal: ss(24),
    },
    footerLoader: {
      paddingVertical: 20,
    },
  });
