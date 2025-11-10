import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    checkbox: {},
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 4,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
    },
    checkboxSelected: {
      borderColor: theme.pallet.success,
    },
    checkboxUnselected: {
      borderColor: theme.pallet.gray100,
    },
    checkmark: {
      color: theme.pallet.success,
      fontWeight: "bold",
    },
    label: { marginLeft: ss(4), color: theme.pallet.subText },
  });
};
