import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    container: { flex: 1 },
    image: {
      height: ss(190),
      width: ss(190),
      borderRadius: 30,
    },
    fireContainer: {
      alignItems: "center",
      marginTop: 10,
    },
    title: {
      fontSize: ss(theme.fontSize._3xLargeLt),
      lineHeight: ss(theme.lineHeight._1xLarge),
    },
    row: {
      flexDirection: "row",
      alignItems: "flex-end",
      justifyContent: "space-between",
    },
    valuesContainer: { padding: 30 },
    col: { width: "48%" },
    servingCounter: { marginTop: 20 },
    fat: {
      color: theme.pallet.yellow,
    },
    carbs: { color: theme.pallet.orange },
    protein: { color: theme.pallet.aquaGreen },
    fiber: { color: theme.pallet.pink },
  });
