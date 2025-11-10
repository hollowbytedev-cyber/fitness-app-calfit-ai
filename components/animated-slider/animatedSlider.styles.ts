import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    container: {
      //   flex: 1,
      //   backgroundColor: "#111111",
    },
    cardContainer: {
      flex: 1,
      //   justifyContent: "center",
      //   alignItems: "center",
    },
  });
};
