import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    crossContainer: {
      padding: ss(6),
      backgroundColor: theme.pallet.background,
      borderRadius: ss(100),
      //   flexWrap: "wrap",
      alignSelf: "flex-start",
    },
    editContainer: {
      padding: ss(8),
      backgroundColor: theme.pallet.gray50,
      borderRadius: ss(100),
      //   flexWrap: "wrap",
      alignSelf: "flex-start",
    },
    screen: {
      backgroundColor: theme.pallet.lightGray,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: {
      maxWidth: "60%",
      marginTop: 20,
      lineHeight: ss(theme.lineHeight.large),
    },

    shadowWrapper: {
      borderRadius: 12,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 1,
      shadowRadius: 12, // Average of 9.9 and 12.1
      elevation: 10, // For Android (no inner shadow on Android natively)
      backgroundColor: "transparent",
    },
    gradientBox: {
      borderRadius: 12,
      padding: 16,
      marginTop: 20,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
    },
    sectionTitle: {
      marginTop: 30,
    },
    headerContainer: {
      paddingBottom: 10,
      backgroundColor: "transparent",
    },
    scrollContainer: { paddingBottom: ss(50) },
    bottomContainer: {
      marginTop: "auto",
      paddingBottom: insets.bottom + 10,
      paddingTop: 6,
      backgroundColor: "transparent",
    },
    btn: { backgroundColor: theme.pallet.primaryBtn },
  });
};
