import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.pallet.gray50,
      justifyContent: "center",
      paddingVertical: ss(14),
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      borderStyle: "dashed",
      borderRadius: ss(12),
    },
    icon: { marginLeft: ss(10) },
  });
};
