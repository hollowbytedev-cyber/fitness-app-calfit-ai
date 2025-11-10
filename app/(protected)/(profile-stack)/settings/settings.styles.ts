import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: { marginBottom: 12 },
    title: { marginVertical: 8 },
    scrollContainer: { flex: 1, marginTop: 20 },
    bottomContainer: {
      marginTop: "auto",
      paddingVertical: 10,
      backgroundColor: theme.pallet.background,
    },
    leftTitle: {
      fontFamily: theme.font.primary,
    },
    rightLabelStyle: { fontFamily: theme.font.primarySemiBold },
    contentContainer: { paddingBottom: ss(30) },
    versionCodeContainer: {
      marginTop: 10,
    }
  });
};
