import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    questionStyle: {
      paddingVertical: ss(theme.spacing.v.small),
      paddingRight: ss(theme.spacing.h._1xSmall),
    },
    cardStyle: {
      paddingVertical: 0,
    },
    container: {
      flex: 1,
      marginTop: 8,
      textAlign: "center",
    },
  });
};
