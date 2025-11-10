import { ss, Theme } from "@/theme";
import { Platform, StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    tabBarContainer: {
      position: "absolute",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: ss(6),
      paddingVertical: ss(6),
      borderRadius: ss(40),
      bottom: Platform.OS === "android" ? insets.bottom + ss(6) : insets.bottom,
      left: ss(16),
      width: "72%",
      gap: ss(10),

      // More prominent glass effect
      backgroundColor: "rgba(186, 182, 182, 0.2)",

      // Optional border for better separation on white backgrounds
      // borderWidth: StyleSheet.hairlineWidth,
      // borderColor: "rgba(0, 0, 0, 0.1)",

      // iOS shadow
      shadowColor: theme.pallet.black,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 16,

      // Android shadow
      elevation: 10,

      overflow: "hidden",
    },

    plusContainer: {
      position: "absolute",
      right: ss(16),
      padding: 14,
      borderRadius: 50,
      bottom:
        Platform.OS === "android"
          ? insets.bottom + ss(6)
          : insets.bottom + ss(1),
      backgroundColor: "rgba(186, 182, 182, 0.2)",
      overflow: "hidden",

      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.1,
      shadowRadius: 12.1,
      elevation: 6,
    },

    tab: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      height: ss(50),
      paddingHorizontal: ss(14),
      borderRadius: ss(25),
      // backgroundColor: theme.pallet.white,
      flexShrink: 1,
    },
    tabText: {
      fontSize: ss(theme.fontSize.medium),
      fontFamily: theme.font.primarySemiBold,
      marginLeft: ss(6),
      marginTop: ss(2),
    },
    selectedContainer: {
      backgroundColor: theme.pallet.primaryBtn,
    },
  });
