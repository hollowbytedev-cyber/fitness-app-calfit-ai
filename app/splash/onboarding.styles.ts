import { ss, Theme } from "@/theme";
import { StyleSheet } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";

export const styleProvider = (theme: Theme, insets: EdgeInsets) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      // backgroundColor: theme.pallet.black,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#000",
    },
    overlay: {
      flex: 1,
      justifyContent: "space-between",
      backgroundColor: "rgba(0,0,0,0.3)",
    },
    topContent: {
      flex: 1,
      alignItems: "center",
    },
    topContainer: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 60,
      marginBottom: 30,
      paddingHorizontal: 10,
    },
    companyName: {
      fontSize: ss(theme.fontSize._1xLarge),
      color: theme.pallet.whiteText,
      paddingTop: 20,
      textAlign: "center",
    },
    heading: {
      color: theme.pallet.whiteText,
      marginBottom: 20,
      fontFamily: theme.font.primaryBoldItalic,
    },
    welcomeText: {
      fontSize: ss(theme.fontSize.mediumLt),
      color: theme.pallet.whiteText,
      paddingHorizontal: 20,
    },
    buttonContainer: {
      // marginHorizontal: 16,
      // flexDirection: "row",
      // justifyContent: "space-between",
      paddingHorizontal: ss(12),
      marginTop: "auto",
      marginBottom: insets.bottom + 16,
    },
    signupButton: {
      // borderWidth: 1,
      backgroundColor: theme.pallet.white,
      borderRadius: 12,
      paddingVertical: 15,
      paddingHorizontal: 30,
      padding: 20,
      marginTop: "auto",
      marginBottom: 50,
      // width: "48%",
    },
    signupText: {
      textAlign: "center",
      color: theme.pallet.whiteText,
    },
    loginButton: {
      borderRadius: 40,
      backgroundColor: theme.pallet.white,
      paddingVertical: 15,
      width: "48%",
    },
    signUp: { backgroundColor: theme.pallet.white, marginTop: 8 },
    btnText: {
      color: theme.pallet.secondaryBackground,
    },
    signUpEmail: { backgroundColor: theme.pallet.primaryBtn, marginTop: 8 },
    bottomText: {
      marginTop: ss(16),
    },
  });
};
