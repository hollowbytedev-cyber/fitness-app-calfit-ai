import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {},
    fireContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      padding: 12,
      backgroundColor: theme.pallet.background,
      borderRadius: 50,
    },
    headerText: { marginLeft: 6 },

    input: { marginTop: 10 },
    DaysCalanderContainer: {
      marginTop: 20,
    },
    goalContainer: {
      marginTop: 30,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    goalText: {
      marginTop: 16,
      fontSize: ss(theme.fontSize.mediumLt),
      fontFamily: theme.font.primarySemiBold,
    },
    goalTextContainer: {},
    value: {
      marginRight: 2,
    },
    bigProgressContainer: {
      marginVertical: 20,
    },
    smallProgressContainer: {
      marginTop: 4,
    },
    gap: {
      marginTop: 30,
    },
    foodBtn: {
      flex: 1,
      borderRadius: 12,
      paddingVertical: ss(10),
      borderColor: theme.pallet.gray,
      maxWidth: "48%",
    },

    logFoodBtn: { marginVertical: 20 },
    desc: {
      lineHeight: ss(theme.lineHeight.small),
    },
    scheduleContainer: {
      padding: theme.size.screenHorizontalPadding,
      paddingTop: 20,
      backgroundColor: theme.pallet.card,
      borderRadius: 16,
      marginTop: 20,
    },
    scrollContainer: { paddingBottom: ss(400) },
    clockIcon: { marginRight: 10 },
    nutritionStatContainer: { width: "40%" },
    progressContainer: { height: ss(230) },
    weekButton: {
      backgroundColor: theme.pallet.gray400,
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.pallet.gray300,
    },
    chevronDown: { marginLeft: 2 },
    weeklyValues: { marginTop: 14 },
    headerImage: { height: ss(42), width: ss(42) },
    progressInfo: { marginLeft: 8 },
    macrosProgressContainer: {
      padding: 6,
      flexDirection: "row",
      borderRadius: ss(50),
      marginBottom: 6,
    },

    macroProgressContainer: {
      // styles.macrosProgressContainer equivalent
      flexDirection: "row",
      alignItems: "center",
      padding: 8,
      marginBottom: 8,
      borderRadius: 100,
    },
    macrosMainContainer: { flex: 1, marginLeft: 10, marginTop: 10 },
    caloriesContainer: { marginTop: 10 },
    historyName: { maxWidth: "80%" },
    calories: { marginLeft: 10 },
    macros: { marginRight: 16 },
    carbs: { color: theme.pallet.orange },
    fats: { color: theme.pallet.yellow },
    protein: { color: theme.pallet.aquaGreen },
    time: {
      backgroundColor: theme.pallet.gray50,
      borderRadius: 12,
      paddingVertical: 4,
      paddingHorizontal: 8,
    },
    empty: {
      flex: 1,
      alignItems: "center",
      // justifyContent: "center",
      marginTop: ss(80),
    },
    flatListContentContainer: {
      paddingVertical: 16,
    },
    nutritionCardPressable: {
      flex: 1,
    },
    foodItemContainer: { flex: 1, marginBottom: 10 },
    innerContainer: {
      flex: 1,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      marginBottom: ss(130),
      // backgroundColor: theme.pallet.lightGray,
      paddingTop: insets.top,
    },
    scrollContentContainer: {
      flexGrow: 1,
      paddingTop: 20,
      paddingBottom: insets.bottom + ss(50), // Add bottom inset padding
    },
    foodHistoryList: {
      flex: 1,
      marginBottom: 20,
    },
    flatListContainer: {
      flex: 1,
    },
    deleteContainer: {
      borderRadius: ss(20),
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
    emptyTitle: { fontSize: ss(theme.fontSize.medium), textAlign: "center" },
    emptyContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      marginTop: ss(70),
      // backgroundColor: "red"÷÷÷,
    },
    headerLeftSection: {
      flex: undefined,
      alignItems: undefined,
    },
  });
};
