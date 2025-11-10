import { StyleSheet, Dimensions } from "react-native";
import { ss, Theme } from "@/theme";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      position: "absolute",
      bottom: ss(insets.bottom) + 80,
      right: theme.spacing.other.screenHorizontal,
      borderRadius: ss(16),
      backgroundColor: theme.pallet.background,
      padding: theme.spacing.other.screenHorizontal,
      shadowColor: theme.pallet.secondaryBackground,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
      paddingRight: ss(40),
    },
    backdropWrapper: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: "center",
      alignItems: "center",
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
    },
    itemContainer: {
      paddingVertical: ss(8),
    },
    itemTitle: { marginLeft: ss(8), marginTop: ss(2) },
  });
};
