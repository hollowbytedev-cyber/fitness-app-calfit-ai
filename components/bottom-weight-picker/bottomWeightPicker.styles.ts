import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      padding: 20,
      flex: 1,
    },
    label: {
      marginBottom: 20,
      fontFamily: theme.font.primarySemiBold,
    },
    saveButton: { marginTop: "auto", marginBottom: insets.bottom },
    mainContainer: { justifyContent: "space-between" },
    pickerContainer: { flex: 1 },
    subContainer: { width: "45%" },
    inputIOS: {
      fontSize: 16,
      paddingVertical: 12,
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: "gray",
      borderRadius: 4,
      color: "black",
      paddingRight: 30, // to ensure the text is not behind the icon
    },

    inputAndroid: {
      fontSize: 16,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderWidth: 1,
      borderColor: "gray",
      borderRadius: 4,
      color: "black",
      paddingRight: 30, // to ensure the text is not behind the icon
    },
    title: { fontFamily: theme.font.primarySemiBold },
  });
};
