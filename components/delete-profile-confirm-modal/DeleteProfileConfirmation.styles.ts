import { ss, Theme } from "@/theme";
import { Platform, StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    container: {
      width: "95%",
    },
    modalContent: {
      backgroundColor: theme.pallet.white,
      borderRadius: 12,
      padding: 20,
    },
    title: {
      marginBottom: 20,
    },
    deleteBtn: {
        marginTop: 20,
        backgroundColor: "rgba(239, 68, 68, 0.16)"
    },
    deleteButtonTxt: {
        color: "#EF4444",
        opacity: 1,
    }
  });
