import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    gradientBorder: {
      padding: 1,
      borderRadius: 12,
      marginBottom: ss(4),
    },
    innerWrapper: {
      borderRadius: 11, // Slightly smaller than border radius
      paddingHorizontal: ss(12),
      paddingVertical: ss(15),
      backgroundColor: theme.pallet.inputBg,
    },
    selectedInnerWrapper: {
      backgroundColor: theme.pallet.transparent, // Subtle selected state
    },
  });
};
