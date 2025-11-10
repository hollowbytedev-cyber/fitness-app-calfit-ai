import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    xAxisLabelText: {
      color: "gray",
      fontSize: ss(theme.fontSize.small),
      marginLeft: ss(4),
    },
    container: {
      backgroundColor: theme.pallet.background,
      padding: ss(16),
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    menuContainer: {
      backgroundColor: theme.pallet.gray50,
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
    },
    selectedPopupLabel: {
      color: theme.pallet.gray300,
    },
    totalCaloriesText: {
      color: theme.pallet.gray400,
      fontFamily: theme.font.primaryBold,
      marginVertical: 10,
      lineHeight: theme.lineHeight._1xLarge,
    },
    icon: {
      marginLeft: 4,
    },
    protein: { color: theme.pallet.aquaGreen, marginRight: ss(10) },
    carbs: { color: theme.pallet.orange, marginRight: ss(10) },
    fats: { color: theme.pallet.yellow, marginRight: ss(10) },
    fiber: { color: theme.pallet.primaryBtn, marginRight: ss(10) },
    infoContainer: { marginTop: ss(16) },
    tooltipContainer: {
      backgroundColor: "red",
      paddingHorizontal: ss(8),
      paddingVertical: ss(4),
      borderRadius: ss(4),
    },
    tooltipText: {
      color: theme.pallet.white,
      fontSize: ss(12),
    },
    popupContainer: {
      padding: 10,
      backgroundColor: theme.pallet.background,
      borderRadius: 8,
    },
    popupValues: { lineHeight: ss(theme.lineHeight._1xSmallLt) },
    popupDay: { marginTop: 4 },
    // invisibleButtonsContainer: {
    //   position: "absolute",
    //   flexDirection: "row",
    //   justifyContent: "center",
    //   width: "100%",
    //   top: 0,
    //   paddingHorizontal: ss(20),
    // },
    // invisibleButton: {
    //   width: ss(25),
    //   height: ss(180),
    //   marginRight: ss(15),
    // },

    invisibleButtonsContainer: {
      position: "absolute",
      flexDirection: "row",
      left: 0,
      right: 0,
      height: 0, // Make container invisible but still able to measure
    },
    invisibleButton: {
      height: 1, // Minimal height for measurement
      backgroundColor: "transparent",
      width: ss(26),
    },
    menuTriggerStyle: {
      borderRadius: 26,
      overflow: "hidden",
    },
  });
};
