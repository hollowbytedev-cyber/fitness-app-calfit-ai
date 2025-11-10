import { ss } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (colors: any) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.cardBg,
      borderRadius: ss(12),
      paddingVertical: ss(12),
      paddingHorizontal: ss(12),
        // Shadow styles causing issues on Android with borderRadius
    //   marginVertical: ss(8),
    //   marginHorizontal: ss(0),
    //   shadowColor: "#000",
    //   shadowOffset: { width: 0, height: 2 },
    //   shadowOpacity: 0.08,
    //   shadowRadius: ss(8),
    //   elevation: 2,
    },
    dragHandle: {
      paddingRight: ss(8),
      paddingVertical: ss(4),
      justifyContent: "center",
      alignItems: "center",
    },
    image: {
      width: ss(80),
      height: ss(80),
      borderRadius: ss(8),
      marginRight: ss(12),
      backgroundColor: colors.skeleton,
    },
    contentContainer: {
      flex: 1,
      justifyContent: "center",
    },
    title: {
      fontSize: ss(16),
      marginBottom: ss(8),
      color: colors.text,
    },
    infoBadgesContainer: {
      gap: ss(8),
      flexWrap: "wrap",
    },
    infoBadge: {
      backgroundColor: colors.badgeBg || "#F5F5F5",
      paddingVertical: ss(4),
      paddingHorizontal: ss(10),
      borderRadius: ss(6),
      justifyContent: "center",
      alignItems: "center",
    },
    rightActions: {
      marginLeft: ss(8),
      gap: ss(4),
    },
    chevronIcon: {
      marginLeft: ss(4),
    },
    deleteContainer: {
      borderRadius: ss(12),
      marginLeft: 8,
    },
  });