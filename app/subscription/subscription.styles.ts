import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.pallet.lightGray,
      paddingHorizontal: theme.size.screenHorizontalPadding,
    },
    innerContainer: {
      flex: 1,
      paddingTop: insets.top,
    },
    pillContainer: {
      marginTop: 30,
    },
    title: {
      marginLeft: ss(30),
    },
    bottomContainer: {
      marginTop: "auto",
      marginBottom: insets.bottom + 5,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      backgroundColor: theme.pallet.background,
      paddingTop: ss(10),
    },
    tabBarTitle: {
      fontSize: ss(16),
    },
    tabbarIndicator: {
      backgroundColor: "black", // pointer color
      height: 2,
    },
    gradientBox: {
      borderRadius: ss(12),
      padding: ss(16),
      marginVertical: ss(20),
    },
    gradientBoxDesc: {
      marginTop: ss(10),
      lineHeight: ss(theme.lineHeight._1xSmall),
    },
    container: {
      borderColor: theme.pallet.gray50,
      borderBottomColor: theme.pallet.yellow,
      marginHorizontal: 0,
    },
    blueBorder: {
      borderBottomColor: theme.pallet.primaryBtn,
    },
    price: { marginTop: ss(4), marginBottom: ss(8) },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    premiumHelpText: {
      marginVertical: ss(20),
    },
    premiumIconContainer: {
      marginRight: ss(10),
    },
    premiumContainer: {
      paddingVertical: ss(16),
      borderBottomColor: theme.pallet.gray,
      borderBottomWidth: 1,
    },
    premiumFirst: { paddingTop: 0 },
    premiumLast: {
      paddingBottom: 0,
      borderBottomWidth: 0,
    },
    premiumTextContainer: { flex: 1 },
    freeContainer: { paddingHorizontal: ss(16) },
    comparePlanText: { paddingTop: ss(10) },
    workoutGradientBorder: {
      borderRadius: ss(16),
      paddingBottom: 3,
      marginTop: ss(12),
      width: "32%",
    },
    bottomSheet: { padding: 20 },
    headerContainer: { paddingHorizontal: ss(16) },
    priceCardsScrollView: {
      marginVertical: ss(10),
    },

    priceCardsContainer: {
      paddingHorizontal: ss(16),
      paddingRight: ss(32),
    },

    priceCardWrapper: {
      marginRight: ss(12),
      minWidth: ss(130),
      maxWidth: ss(150),
    },

    // Price Card Styles
    priceCardContainer: {
      position: "relative",
      minWidth: ss(150),
    },

    currentPlanBadge: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: "#4285F4",
      borderTopLeftRadius: ss(12),
      borderTopRightRadius: ss(12),
      paddingVertical: ss(5),
      zIndex: 1,
    },

    priceCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: ss(12),
      paddingHorizontal: ss(14),
      paddingVertical: ss(18),
      paddingTop: ss(22),
      borderWidth: 2,
      borderColor: "#E5E5E5",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      minHeight: ss(150),
    },

    selectedPriceCard: {
      borderColor: "#4285F4",
      borderWidth: 3,
    },

    // New style for current plan card
    currentPlanCard: {
      borderColor: "#4285F4",
      borderWidth: 3,
      paddingTop: ss(30),
    },

    priceCardTitle: {
      fontSize: ss(14),
      fontWeight: "600",
      color: "#4285F4",
      marginBottom: ss(8),
      textAlign: "center",
    },

    priceRow: {
      flexDirection: "row",
      marginBottom: ss(12),
    },
    priceSuffix: {
      marginLeft: ss(4),
      color: "#6B7280",
      fontSize: theme.fontSize.medium
    },
    priceDivider: {
      height: 1,
      width: "100%",
      borderStyle: "dashed",
      borderWidth: 0.5,
      borderColor: "#E5E7EB",
      marginVertical: ss(12),
    },
    secondaryPrice: {
      fontSize: theme.fontSize.medium,
      marginBottom: ss(4),
      color: "#374151",
    },
    secondaryLabel: {
      fontSize: ss(14),
      marginBottom: ss(2),
    },
    mainPriceText: {
      fontSize: theme.fontSize.large
    },
    badge: { backgroundColor: "green", padding: '8', borderRadius: 20, marginBottom: ss(8), },
    badgeText: { color: "white", fontSize: ss(12), fontWeight: "600" },
  });
};
