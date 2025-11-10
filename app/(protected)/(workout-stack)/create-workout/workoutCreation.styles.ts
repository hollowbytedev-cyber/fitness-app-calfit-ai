import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: theme.spacing.other.screenHorizontal,
    },
    mainContent: {
      flex: 1,
      gap: ss(12),
    },
    draggableListContent: {
      flexGrow: 1,
      paddingBottom: ss(8),
    },
    label: {
      marginTop: ss(8),
      marginBottom: ss(6),
      color: theme.pallet.subText,
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: ss(60),
      gap: ss(8),
    },
    addIconContainer: {
      backgroundColor: "#E0E0E0",
      borderRadius: 100,
      padding: 16,
    },
    addBtn: {
      borderRadius: 100,
      width: "45%",
    },
    addBtnIcon: {
      marginLeft: 0,
      marginRight: 8,
    },
    exerciseRow: {
      marginBottom: ss(8),
    },
    exerciseCard: {
      paddingVertical: 0,
      paddingHorizontal: 0,
      margin: 0,
      borderRadius: ss(16),
    },
    rightIcons: {
      gap: ss(2),
      marginLeft: ss(6),
    },
    addExerciseDashed: {
      marginTop: ss(8),
      marginBottom: ss(8),
      borderRadius: ss(12),
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: theme.pallet.gray100,
      paddingVertical: ss(16),
      alignItems: "center",
    },
    rowActions: {
      gap: ss(4),
      alignSelf: "flex-end",
      marginTop: ss(6),
    },
    sheetContent: {
      paddingHorizontal: theme.spacing.other.screenHorizontal,
    },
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
    chipsRow: {
      flexWrap: "wrap",
      gap: ss(10),
      marginBottom: ss(12),
    },
    chip: {
      paddingHorizontal: ss(14),
      paddingVertical: ss(8),
      borderRadius: ss(20),
      backgroundColor: theme.pallet.secondaryBackground,
    },
    selectItem: {
      marginBottom: ss(8),
    },
    sheetSubtitle: {
      marginTop: ss(4),
      marginBottom: ss(16),
    },
    filterChipsContainer: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      marginBottom: ss(16),
    },
    workoutOptions: {
      backgroundColor: "#B9B9B9",
      borderRadius: ss(12),
      padding: ss(16),
      marginBottom: ss(12),
    },
    workoutNowCheckbox: {
      backgroundColor: "rgba(28, 28, 28, 0.1)",
      margin: 0,
      borderRadius: ss(8),
      padding: ss(8),
    },
    dateTimeRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: ss(12),
    },
    dateTimeInput: {
      flex: 1,
      borderRadius: ss(8),
    },
    calendarIcon: {
      backgroundColor: "rgba(28, 28, 28, 0.1)",
      borderRadius: ss(8),
      padding: ss(12),
      width: ss(48),
      height: ss(48),
      alignItems: "center",
      justifyContent: "center",
    },
    footerContainer: {
      paddingVertical: ss(16),
      backgroundColor: theme.pallet.background,
      borderTopColor: theme.pallet.gray100,
      gap: ss(16),
    },
    saveButton: {
      backgroundColor: theme.pallet.text,
      borderRadius: ss(12),
      paddingVertical: ss(16),
      marginTop: ss(8),
    },
    deleteContainer: {
      borderRadius: ss(12),
      marginLeft: 8,
    },
  });


