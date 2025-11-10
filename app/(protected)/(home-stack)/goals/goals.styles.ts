import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    DaysCalanderContainer: {
      marginTop: 20,
    },
    innerContainer: {
      flex: 1,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      //   marginBottom: ss(130),
      paddingTop: insets.top,
      backgroundColor: "red",
    },
    scrollContentContainer: {
      flexGrow: 1,
      paddingTop: 20,
      paddingBottom: insets.bottom + ss(50),
    },
    infoContainer: {
      marginBottom: ss(4),
    },
    infoMainContainer: {
      marginBottom: ss(26),
    },
    menuContainer: {
      backgroundColor: theme.pallet.gray50,
      paddingHorizontal: 14,
      paddingVertical: 4,
      borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
    },
    selectedPopupLabel: {
      color: theme.pallet.gray300,
    },
    icon: {
      marginLeft: 4,
    },
    card: {
      padding: ss(12),
    },
    tabsContainer: { marginTop: ss(16) },
    tabContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    tabButton: {
      paddingVertical: ss(4),
      paddingHorizontal: ss(10),
      borderRadius: ss(12),
      marginRight: ss(8), // optional spacing between tabs
    },
    iconContainer: {
      marginRight: ss(6),
    },
    subTitle: {
      marginTop: ss(10),
      marginBottom: ss(30),
    },
    goalText: {
      marginTop: ss(20),
    },
    labelStyle: { color: theme.pallet.gray200 },
  });
};
