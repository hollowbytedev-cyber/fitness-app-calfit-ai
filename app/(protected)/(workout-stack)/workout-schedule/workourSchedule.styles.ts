import { Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    title: { marginBottom: 10, marginTop: 20 },
    date: {
      marginLeft: 8,
      marginBottom: 8,
    },
    name: {
      marginBottom: 10,
    },
    flatlistContainer: {
      marginTop: 20,
      paddingBottom: 20,
    },
    itemContainer: { flex: 1, marginBottom: 20 },
  });
};
