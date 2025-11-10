import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      marginBottom: 15, // Space between search bar and other elements
      paddingHorizontal: 10,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderRadius: 12, // Rounded borders
      // paddingHorizontal: 15, // Horizontal padding for better spacing
      height: ss(40), // Adjust the height to give more space vertically
      paddingVertical: 5, // Extra padding inside for vertical spacing
      borderColor: theme.pallet.black,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: theme.pallet.text, // Text color from your theme
      paddingVertical: 0, // Remove default vertical padding to avoid clipping
    },
    icon: {
      // marginRight: 10, // Space between the input field and the icon
      marginLeft: 15,
      marginRight: 6,
    },
    xicon: {
      paddingHorizontal: 10,
    },
  });
};
