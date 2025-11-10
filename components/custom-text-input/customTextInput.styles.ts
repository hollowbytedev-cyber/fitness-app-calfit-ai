import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    gradientBorder: {
      padding: 1,
      borderRadius: 12,
      marginBottom: 4,
    },
    innerWrapper: {
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: theme.pallet.inputBg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      height: ss(45),
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
    },
    input: {
      flex: 1,
      fontSize: 16,
      paddingRight: 10,
      color: theme.pallet.text,
    },
    iconWrapper: {
      paddingLeft: 6,
    },
    error: {
      marginLeft: 6,
    },
    titleContainer: {
      alignSelf: "flex-start", // Aligns the title to the start (left)
      marginLeft: 4, // Optional: tweak to align with input padding
      // marginBottom: -ss(theme.spacing.v._3xSmallLt),
    },
  });
};
