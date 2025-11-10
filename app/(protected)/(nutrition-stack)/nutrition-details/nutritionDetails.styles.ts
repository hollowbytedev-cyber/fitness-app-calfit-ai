import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    DaysCalanderContainer: {
      marginTop: 20,
    },
    innerContainer: {
      flex: 1,
      paddingHorizontal: theme.size.screenHorizontalPadding,
      marginBottom: ss(130),
      paddingTop: insets.top,
    },
    scrollContentContainer: {
      flexGrow: 1,
      paddingTop: 20,
      paddingBottom: insets.bottom + ss(50),
    },
    infoContainer: {
      marginBottom: ss(4),
    },
    infoMainContainer: {
      marginBottom: ss(26),
    },
  });
};
