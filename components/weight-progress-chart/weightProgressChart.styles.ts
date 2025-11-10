import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = (theme: Theme) =>
  StyleSheet.create({
    container: {
      // width: "100%",
      backgroundColor: theme.pallet.background,
      borderRadius: 16,
      borderColor: theme.pallet.gray50,
      borderWidth: 1,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    header: {
      borderBottomWidth: 1,
      borderColor: theme.pallet.gray50,
    },
    subHeader: {
      flex: 1,
      borderRightWidth: 1,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderColor: theme.pallet.gray50,
    },
    subHeaderAlt: {
      flex: 1,
      paddingHorizontal: 16,
    },
    stats: {
      padding: 16,
      borderBottomWidth: 1,
      borderColor: theme.pallet.gray50,
    },
    chartWrapper: {
      padding: 16,
    },
    menuContainer: {
      // backgroundColor: theme.pallet.lightGray,
      // paddingHorizontal: 16,
      // paddingVertical: 6,
      // borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
      marginTop: ss(5),
    },
    selectedPopupLabel: {
      // color: theme.pallet.gray300,
    },
  });
