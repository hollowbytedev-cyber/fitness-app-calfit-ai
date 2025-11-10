import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: ss(4),
      shadowColor: theme.pallet.black,
      shadowOpacity: 0.05,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      padding: 0,
      // marginBottom: ss(30),
    },
    container: {
      marginHorizontal: 0,
    },
    paragraph: {
      lineHeight: 20,
      marginBottom: 12, // space between paragraphs
      marginRight: 12,
    },
    content: { marginTop: 20 },
    titleContainer: {
      marginBottom: ss(40),
    },
    title: {
      marginTop: ss(2),
      marginLeft: 6,
    },
    footer: {
      backgroundColor: theme.pallet.gray10,
      position: "absolute",
      bottom: ss(0),
      //   left: ss(1),
      //   right: ss(1),
      paddingVertical: 7,
      borderBottomEndRadius: ss(8),
      padding: 16,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      left: 0,
      right: 0,
    },
    completedBottomBorder: { borderBottomColor: theme.pallet.aquaGreen },
    workoutGradientBorder: {
      borderRadius: ss(16),
      paddingBottom: 3, // to simulate 1px gradient border
      marginTop: ss(12),
    },
  });
};
