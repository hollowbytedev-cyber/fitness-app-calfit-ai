import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    bottomContainer: {
      marginTop: "auto",
      marginBottom: insets.bottom + 10,
    },
    tickContainer: { marginVertical: ss(20) },
    title: {
      paddingHorizontal: ss(10),
      marginBottom: ss(12),
    },
    summaryContainer: {
      borderWidth: 1,
      borderColor: theme.pallet.lightYellow,
      borderRadius: ss(12),
      paddingVertical: ss(16),
      flex: 1,
      height: ss(110),
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },
    summaryTitle: {
      marginVertical: ss(4),
    },
    firstContainer: { marginVertical: ss(10) },
    additionalInformation: {
      marginTop: ss(22),
      marginBottom: ss(16),
    },
    infoDesc: {
      marginTop: ss(4),
      marginBottom: ss(2),
    },
    infoContainer: { padding: ss(10) },
    scrollContainer: { flex: 1, marginBottom: ss(20) },
    supplimentTitle: {
      marginVertical: ss(12),
    },
    supplimentDesc: {
      lineHeight: ss(theme.lineHeight.smallLt),
    },
    supplementCard: {
      marginVertical: ss(22),
    },
    goalCardContainer: {
      borderColor: theme.pallet.lightYellow,
      borderWidth: 1,
      borderRadius: ss(12),
      padding: ss(16),
      marginBottom: ss(16),
    },
    goalCardItemDescContainer: {
      marginHorizontal: ss(12),
    },
  });
};
