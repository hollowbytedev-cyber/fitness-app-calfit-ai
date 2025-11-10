import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.pallet.gray10,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    profileImage: {
      height: ss(66),
      width: ss(66),
    },
    profileContainer:{
      marginTop: ss(16),
    },
    profileInfoContainer: {
      marginLeft: ss(20),
      marginBottom: ss(22),
    },
    referralCardContainer: {
      backgroundColor: theme.pallet.secondaryBackground,
      borderRadius: 12,
      padding: 16,
      marginVertical: 20,
    },
    btn: {
      flexDirection: "row",
      alignItems: "center",
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.pallet.gray100,
      paddingVertical: ss(12),
      paddingLeft: 20,
      width: "48%",
      backgroundColor: theme.pallet.background,
    },
    btnText: {
      marginLeft: 10,
    },
    more: {
      marginTop: 16,
    },
    btnContainer: { marginVertical: 12 },
    graphTopContainer: {
      borderBottomWidth: 1,
      borderColor: theme.pallet.gray50,
    },
    graphTopSubContainer: {
      flex: 1,
      borderRightWidth: 1,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderColor: theme.pallet.gray50,
    },
    graphTopSubContainerTwo: { flex: 1, paddingHorizontal: 16 },
    scrollContainer: {
      flex: 1,
    },
    contentContainer: { paddingBottom: ss(100) },
    menuContainer: {
      backgroundColor: theme.pallet.lightGray,
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
    },
  });
};
