import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) => {
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      justifyContent: "space-between",
      // alignItems: "center",
      borderRadius: 16,
      marginVertical: ss(4),
      shadowColor: theme.pallet.black,
      shadowOpacity: 0.05,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      flex: 1,
      // padding: ss(12), // ensures spacing around content
    },
    image: {
      height: ss(52),
      width: ss(52),
      borderRadius: 12,
    },
    details: {
      flex: 1, // take up remaining horizontal space
      marginLeft: ss(16),
    },
    timeContainer: {
      marginTop: ss(4),
      flexDirection: "row",
      flexWrap: "wrap", // allow multiple rows
      gap: ss(8),
      alignItems: "center",
    },
    infoContainer: {
      maxWidth: ss(100), // prevent excessive width
      backgroundColor: theme.pallet.gray50,
      paddingHorizontal: ss(6),
      paddingVertical: ss(4),
      borderRadius: 4,
    },
    subtitle: {
      marginLeft: 2,
    },
  });
};
