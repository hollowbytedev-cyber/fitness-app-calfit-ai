import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: { flexDirection: "row", alignItems: "center" },
    stepsBase: {
      flex: 1,
      height: 4,
      marginHorizontal: 2,
      borderRadius: 5,
    },
    stepActive: {
      backgroundColor: theme.pallet.secondaryBackground,
    },
    stepInactive: {
      backgroundColor: theme.pallet.gray,
    },
  });
};
