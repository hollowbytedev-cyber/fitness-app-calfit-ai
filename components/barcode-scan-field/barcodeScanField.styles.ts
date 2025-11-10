import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    gradientBorder: {
      padding: 1,
      borderRadius: 12,
      marginBottom: 4,
    },
    container: {
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: theme.pallet.inputBg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      height: ss(50),
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      display: "flex",
    },
    input: {
      flex: 1,
      fontSize: 16,
      paddingRight: 10,
      color: theme.pallet.text,
      display: "flex",
      justifyContent: "space-between",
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
    },
    label: {
      marginBottom: 6,
      fontSize: 14,
      color: theme.pallet.text,
    },

    inputField: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      borderRadius: 8,
      padding: 12,
      justifyContent: "space-between",
    },
    placeholder: {
      color: theme.pallet.placeholder,
      //   fontSize: 14,
      flex: 1,
    },
    barcodeText: {
      color: theme.pallet.text,
      //   fontSize: 14,
      flex: 1,
    },
    scanIcon: {
      marginLeft: 10,
    },
  });
};
