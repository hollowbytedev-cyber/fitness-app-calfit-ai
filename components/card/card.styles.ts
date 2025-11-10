import { Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    shadowContainer: {
      marginHorizontal: 2,
      borderRadius: 16,
      shadowColor: theme.pallet.black,
      shadowOffset: {
        width: 0,
        height: 2, // Increased from 2 to 4 for more depth
      },
      shadowOpacity: 0.1, // Increased from 0.2 for stronger shadow
      shadowRadius: 4, // Increased from 6 for softer edges
      elevation: 3, // Increased from 4 for Android
    },

    container: {
      padding: 20,
      borderRadius: 16, // Slightly less than the gradientBorder
      backgroundColor: theme.pallet.background,
    },
  });
};
