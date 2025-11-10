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
    title: { fontFamily: theme.font.primarySemiBold },
  });
};
