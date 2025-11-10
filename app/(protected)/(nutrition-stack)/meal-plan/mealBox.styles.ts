import { ss, Theme } from "@/theme";
import { Platform, StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    cardContainer: {
      padding: theme.size.screenHorizontalPadding,
      paddingVertical: 20,
      backgroundColor: theme.pallet.lightBtn,
      borderRadius: 16,
      marginTop: 20,
      ...Platform.select({
        ios: {
          shadowColor: theme.pallet.black,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 3,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    title: {
      marginTop: 20,
      marginBottom: 5,
    },
    container: {
      paddingBottom: ss(50),
    },

    rowBack: {
      // backgroundColor: 'red',
      flex: 1,
      alignItems: "flex-end",
      justifyContent: "center",
      paddingRight: 20,
    },
    backText: {
      color: "#fff",
    },
    rowFront: {
      backgroundColor: "#fff",
      borderBottomColor: "#ccc",
      borderBottomWidth: 1,
      padding: 20,
    },
    DaysCalanderContainer: {
      marginTop: 20,
    },
    btn: {
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.pallet.background,
      paddingHorizontal: ss(10),
      paddingBottom: 12,
      borderRadius: 12,
      width: "32%",
      borderColor: theme.pallet.gray50,
      marginTop: ss(20),
    },
    foodBtn: { paddingTop: ss(10) },
    btnLabel: {
      marginTop: ss(6),
    },
    caloriesContainer: {
      // backgroundColor: theme.pallet.lightGray,
      // padding: 20,
      // marginVertical: 20,
      // borderRadius: 12,
      paddingVertical: ss(18),
      paddingHorizontal: ss(12),
      padding: 0,
      marginHorizontal: 0,
    },
    caloriesInfoContainer: {
      // backgroundColor: theme.pallet.gray50,
      width: "32%",
    },
    caloriesInfo: {
      marginTop: 10,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.pallet.gray50,
    },
    daysWrapper: { flex: 1 },
    innerCalanderContainer: { flex: 1 },
    keyboardAvoidingContainer: {
      flex: 1,
    },
    screenContainer: { backgroundColor: theme.pallet.lightGray },
    scrollContentContainer: {
      flexGrow: 1,
      paddingBottom: ss(380) + insets.bottom,
    },
    subTitle: { marginTop: ss(10) },
    nutritionDetailsContainer: { marginTop: ss(16) },
    nutritionDetailsText: { marginTop: ss(2), marginLeft: ss(4) },
    workoutGradientBorder: {
      borderRadius: ss(16),
      paddingBottom: 3,
      marginTop: ss(12),
      marginHorizontal: 2,
      shadowColor: theme.pallet.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
  });
