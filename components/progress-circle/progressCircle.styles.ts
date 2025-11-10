import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    circleContainer: {
      alignItems: "center",
      justifyContent: "center",
      marginHorizontal: 5,
      marginBottom: 20,
    },
    progressText: {
      fontSize: 16,
      color: theme.pallet.text,
      textAlign: "center",
      transform: [{ translateY: -10 }],
    },

    label: {
      marginTop: 10,
      fontSize: ss(theme.fontSize.mediumLt),
      textAlign: "center",
      width: 100,
    },
    progressWrapper: {
      ...StyleSheet.absoluteFillObject,
      alignItems: "center",
      justifyContent: "center",
    },
  });
};
