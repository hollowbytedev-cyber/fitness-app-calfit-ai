import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    buttonWrapper: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      rowGap: ss(16),
      marginTop: ss(20),
    },
    btnContainer: {
      width: "48%",
    },
    btnText: {
      color: theme.pallet.black,
      fontFamily: theme.font.primary,
      fontSize: ss(theme.fontSize.mediumLt),
    },
    foodBtn: { backgroundColor: theme.pallet.lightYellow },
    voiceBtn: { backgroundColor: theme.pallet.lightPink },
    barcodeBtn: { backgroundColor: theme.pallet.lightBlue },
    scanBtn: { backgroundColor: theme.pallet.lightOrange },
    card: {
      backgroundColor: theme.pallet.oldCard,
      padding: 10,
      borderRadius: 22,
    },
    title: { marginVertical: 20 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    innerCardContainer: {
      backgroundColor: theme.pallet.background,
      padding: 20,
      borderRadius: 22,
      marginVertical: 6,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      marginTop: ss(170),
    },
    scrollContainer: { flex: 1, marginBottom: ss(2) },
  });
