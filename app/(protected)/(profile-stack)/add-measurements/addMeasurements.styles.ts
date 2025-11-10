import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.pallet.lightGray,
    },
    cardContainer: {
      marginBottom: 0,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 12,
      backgroundColor: theme.pallet.background,
    },
    scrollContainer: { flex: 1 },
    contentContainer: { paddingBottom: 100 },
    items: {
      lineHeight: ss(theme.lineHeight.mediumLt),
    },
    title: { marginBottom: ss(10) },
    secondContainer: {
      marginTop: ss(10),
    },
    input: {
      fontSize: ss(theme.lineHeight._1xSmall),
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      paddingVertical: ss(2),
      paddingRight: ss(4),
      borderRadius: ss(6),
      marginRight: ss(8),
      textAlign: "right",
      width: ss(60),
    },
    container: {
      paddingVertical: ss(14),
      borderBottomColor: theme.pallet.gray50,
      borderBottomWidth: 1,
    },
    borderBottomWidth: { borderBottomWidth: 0 },
    bottomContainer: {
      marginTop: "auto",
      paddingBottom: insets.bottom + 10,
      paddingTop: 10,
      backgroundColor: theme.pallet.background,
    },
  });
};
