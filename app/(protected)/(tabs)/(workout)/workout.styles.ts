import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    // Layout
    innerContainer: {
      paddingHorizontal: theme.size.screenHorizontalPadding,
      paddingTop: insets.top,
      backgroundColor: theme.pallet.gray10,
    },
    scrollContainer: {
      paddingBottom: ss(400),
    },

    // Header
    headerImage: {
      height: ss(42),
      width: ss(42),
    },

    // Calendar
    daysCalanderContainer: {
      marginTop: ss(18),
    },

    // Gradient Cards
    gradientBorder: {
      borderRadius: ss(16),
      padding: 1.5,
    },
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

    // Card Contents
    innerContainerGradient: {
      flex: 1,
      borderRadius: ss(16),
      paddingVertical: ss(18),
      paddingHorizontal: ss(16),
      shadowColor: theme.pallet.gray,
      shadowOffset: { width: 0, height: 7 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 4,
    },
    innerGoalContainer: {
      paddingVertical: ss(18),
      paddingHorizontal: ss(12),
    },

    // Typography
    label: {
      marginBottom: ss(8),
    },
    heading: {
      marginBottom: ss(12),
    },
    subHeading: {
      marginBottom: ss(8),
    },
    statText: {
      marginLeft: ss(4),
    },
    subTitle: {
      marginVertical: ss(4),
      lineHeight: ss(theme.lineHeight.small),
    },
    checkinDesc: {
      lineHeight: ss(theme.lineHeight.medium),
    },

    // List Items
    upcomingItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: ss(8),
    },
    verticalLine: {
      width: ss(2.5),
      height: "100%",
      backgroundColor: theme.pallet.orange,
      marginRight: ss(8),
      borderRadius: ss(12),
    },

    // Buttons
    button: {
      marginTop: ss(12),
      backgroundColor: theme.pallet.lightGray,
      padding: ss(12),
      borderRadius: ss(12),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: theme.pallet.gray50,
    },
    showScheduleText: { marginTop: ss(2) },
    startBtn: {
      paddingVertical: ss(10),
      paddingHorizontal: ss(22),
      borderRadius: ss(12),
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-end",
      borderColor: theme.pallet.gray200,
      backgroundColor: theme.pallet.aquaGreen,
    },

    // Health Cards
    healthCardContainer: {
      borderWidth: 1,
      borderColor: theme.pallet.lightYellow,
      flex: 1,
      borderRadius: ss(12),
      marginHorizontal: 0,
      paddingHorizontal: 0,
    },
    greenBorder: {
      borderColor: theme.pallet.lightGreen,
    },
    healthCardGradientBox: {
      borderRadius: ss(12),
      width: "31%",
      padding: 0.3,
      height: ss(90),
      marginVertical: ss(6),
    },

    // Stats Section
    healthMainCardContainer: {
      marginTop: ss(20),
    },
    statsCardHeader: {
      marginBottom: ss(10),
    },
    seeDetailsText: {
      marginLeft: "auto",
      marginTop: ss(10),
    },
    doubleArrow: {
      marginTop: ss(8),
    },

    // Common Layout
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: ss(2.5),
    },
    goalContainer: {
      marginTop: ss(10),
    },
    stepsCardContainer: {
      marginTop: ss(20),
    },
    cardTitle: {
      marginLeft: ss(6),
      marginTop: ss(3),
    },
    filterIcon: {
      borderRadius: ss(12),
    },
    headerLeftSection: { flex: undefined, alignItems: undefined },
    iconContainer: {
      width: ss(32),
      height: ss(32),
      backgroundColor: 'rgba(32, 98, 255, 0.1)',
      justifyContent: "center",
      alignItems: "center",
      borderRadius: ss(32)/2
    },
    iconContainerTransparent: {
      width: ss(32),
      height: ss(32),
      backgroundColor: theme.pallet.white,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: ss(32)/2
    }
  });
};
