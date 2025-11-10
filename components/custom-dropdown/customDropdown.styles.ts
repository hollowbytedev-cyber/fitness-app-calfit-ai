import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    dropdown: {
      height: ss(50),
      borderRadius: ss(26),
      borderWidth: 1,
      borderColor: theme.pallet.gray,
      paddingHorizontal: ss(12),
    },
    placeholderStyle: {
      fontSize: ss(14),
    },
    selectedTextStyle: {
      fontSize: ss(14),
      fontWeight: "500",
    },
    dropdownContainer: {
      borderRadius: ss(8),
      paddingVertical: ss(8),
    },
    error: {
      marginLeft: 6,
    },
    itemsContainer: {
      marginTop: 10,
    },
    searchInput: {
      borderRadius: ss(26),
      paddingHorizontal: 10,
    },
  });
};
