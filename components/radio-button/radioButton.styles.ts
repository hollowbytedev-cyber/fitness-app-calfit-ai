import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    circle: {
      width: ss(theme.size.checkableSize),
      height: ss(theme.size.checkableSize),
      borderWidth: ss(theme.size.radioButtonCircleBW),
      borderRadius: ss(theme.size.radius.mediumLt),
      alignItems: "center",
      justifyContent: "center",
      borderColor: theme.pallet.text,
    },
    fillCircle: {
      height: ss(12),
      width: ss(12),
      backgroundColor: theme.pallet.background,
      borderRadius: ss(10),
    },
    container: {
      alignItems: "center",
      flexDirection: "row",
    },
  });
};
