import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.pallet.lightGray,
    },
    cardContainer: {
      marginBottom: 12,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      backgroundColor: theme.pallet.background,
    },
    iconContainer: {
      marginRight: 12,
      backgroundColor: theme.pallet.gray50,
      padding: ss(8),
      borderRadius: ss(8),
    },
    title: {
      marginVertical: ss(8),
    },
    subtitle: {
      marginTop: ss(8),
    },

    scrollContainer: { flex: 1 },
    contentContainer: { paddingBottom: 100 },
    addContainer: { marginTop: ss(10), marginBottom: ss(16) },
    container: {
      backgroundColor: theme.pallet.gray50,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      marginTop: ss(4),
    },
  });
};
