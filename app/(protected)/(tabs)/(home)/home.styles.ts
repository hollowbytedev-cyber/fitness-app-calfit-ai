import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    headerImage: { height: ss(42), width: ss(42) },
    title: {
      fontSize: ss(theme.fontSize._2xLargeLt),
      lineHeight: ss(theme.lineHeight.large),
      fontFamily: theme.font.primarySemiBold,
      width: "92%",
      marginTop: ss(16),
      marginBottom: ss(16),
    },
    card: {
      marginTop: ss(12),
    },
    time: { marginBottom: 4 },
    innerContainer: { paddingHorizontal: theme.size.screenHorizontalPadding },
    input: { marginTop: 10 },
    DaysCalanderContainer: {
      marginTop: 16,
    },
    goalContainer: {
      backgroundColor: "transparent",
      paddingTop: 20,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    bigProgressContainer: {
      marginVertical: ss(12),
    },
    gap: {
      marginTop: ss(12),
    },
    nutritionStatContainer: { width: "40%" },
    gradientBox: {
      shadowColor: "#8998A9",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.9,
      shadowRadius: 35.8,
      elevation: 10,
      borderRadius: 30,
    },
    sliderContainer: {
      marginTop: 20,
    },
    workoutSlideImage: {
      height: ss(58),
      width: ss(57),
      borderRadius: 12,
    },
    sliderCircleContainer: { paddingTop: 30 },
    smallCircle: {
      height: ss(8),
      width: ss(8),
      backgroundColor: "white",
      borderRadius: 1000,
    },
    largeCircle: {
      height: ss(14),
      width: ss(14),
      borderRadius: 1000,
      borderWidth: 1,
      borderColor: "white",
      alignItems: "center",
      justifyContent: "center",
      marginHorizontal: 6,
    },
    subtitle: { marginLeft: 10 },
    cardHeader: { marginBottom: 50 },
    animatedCardContainer: {
      flex: 1,
      marginTop: ss(45),
      height: ss(310),
    },
    iconButton: {
      backgroundColor: "white",
      padding: ss(8),
      borderRadius: 100,
    },
    screenContainer: { backgroundColor: theme.pallet.gray10 },
    stepsCardContainer: {
      marginTop: 20,
    },
    lastCard: {
      marginBottom: ss(110),
    },
    exercises: { marginVertical: ss(6) },
    // chip: {
    //   backgroundColor: theme.pallet.lightGray,
    //   paddingVertical: 4,
    //   paddingHorizontal: 6,
    //   borderRadius: 20,
    //   marginLeft: 10,
    // },
    // reps: {
    //   marginTop: 4,
    // },
    btnContainer: {
      backgroundColor: theme.pallet.lightGray,
      borderWidth: 1,
      borderColor: theme.pallet.gray50,
      marginTop: 20,
    },
    btnText: { color: theme.pallet.black },
    restDayDesc: { lineHeight: 22, marginTop: 10 },
    cehckinDesc: { lineHeight: ss(theme.lineHeight.small) },
    startBtn: {
      paddingVertical: ss(10), // you can tweak this
      paddingHorizontal: 20,
      borderWidth: 1,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-end", // <--- prevents full width stretch
      borderColor: theme.pallet.gray200,
      marginBottom: ss(26),
    },
    // leftTitle: { maxWidth: "60%" },

    leftTitle: {
      maxWidth: "60%",
      flexShrink: 1,
    },

    rightSection: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      flexShrink: 0,
      flexGrow: 0,
      maxWidth: "40%",
    },

    chip: {
      backgroundColor: theme.pallet.lightGray,
      paddingVertical: 4,
      paddingHorizontal: 6,
      borderRadius: 20,
      marginLeft: 10,
      flexShrink: 0,
    },

    reps: {
      marginTop: 4,
      flexShrink: 1,
      minWidth: 0,
    },
    headerLeftSection: { flex: undefined, alignItems: undefined },
    collapsibleWeightContainer: {
      marginBottom: ss(40)
    },
    collapsibleWeightContainerRow: {
      gap: 22,
      marginTop: 20,
    },
    inputContainer: {
      flex: 1.7,
      // backgroundColor: 
    },
    weightSaveBtnContainer: {
      flex: 1,
      backgroundColor: theme.pallet.white,
      borderColor: theme.pallet.mercury,
      borderWidth: 1,
    },
    weightSaveBtnTextContainer: {
      color: theme.pallet.gray600
    },

  });
};
