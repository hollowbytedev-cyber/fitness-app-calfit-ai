import { Colors } from "@/constants/Colors";
import { ss } from "@/theme";
import { StyleSheet } from "react-native";

export const styleProvider = () =>
  StyleSheet.create({
    container: {
      paddingHorizontal: ss(16),
      gap: ss(8),
    },
    title: {
      marginTop: ss(8),
    },
    subtitle: {
      marginTop: ss(4),
    },
    otpContainer: {
      flex: 1,
      width: "100%",
      marginTop: ss(24),
    },
    otpBox: {
      width: ss(48),
      height: ss(56),
      borderRadius: ss(12),
      borderWidth: 1,
      borderColor: Colors.light.gray50,
      backgroundColor: Colors.light.inputBg,
    },
    otpBoxFocused: {
      borderColor: Colors.light.primaryBtn,
    },
    otpText: {
      fontFamily: "Gilroy-SemiBold",
      fontSize: ss(20),
      color: Colors.light.title,
    },
    focusStick: {
      backgroundColor: Colors.light.primaryBtn,
    },
    verifyBtn: {
      marginTop: ss(24),
    },
    resendRow: {
      marginVertical: ss(12),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: ss(8),
    },
  });


