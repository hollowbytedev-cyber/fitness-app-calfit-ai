import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    listContainer: {
      paddingVertical: 10,
    },
    chip: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 20,
      marginRight: 8,
      borderWidth: 1,
    },
    chipIdle: {
      backgroundColor: theme.pallet.background,
      borderColor: theme.pallet.gray100,
    },
    chipSelected: {
      backgroundColor: theme.pallet.black,
      borderColor: theme.pallet.black,
    },
    chipTextIdle: {
      color: theme.pallet.black,
    },
    chipTextSelected: {
      color: theme.pallet.white,
      fontWeight: 'bold',
    },
  });
};
