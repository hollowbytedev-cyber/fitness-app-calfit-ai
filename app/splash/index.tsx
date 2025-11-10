import { useIsFocused } from "@react-navigation/native";
import React, { useState } from "react";
import { ImageBackground, Platform, StyleSheet } from "react-native";
// import useAuthUserStore from "../../store/useAuthUserStore";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import SocialSignInButton from "@/components/social-sign-in-btns/SocialSignInButtons";
import { screenRoutes } from "@/constants/screenRoutes";
import { useThemedStyle } from "@/theme";
import { useRouter } from "expo-router";
import { styleProvider } from "./onboarding.styles";
import { useLogin } from "../login/useLogin";
import { useAuth } from "@/store/auth";
import { handleGoogleSignIn } from "@/services/googleAuth";
import { _fetchUserOnboardingId } from "@/api/apiFunctions";
import { signInWithApple } from "@/services/AppleAuth.ios";
import { showConsoleLogs } from "@/utils/globalUtils";

const FirstScreen: React.FC = () => {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);
  const {
    handleLogin,
    loading,
    isError,
    error,
    setAuthDataToStore,
    handleUserMapping,
    userMappingLoading,
  } = useLogin();
  const setEmail = useAuth((state) => state.setEmail);
  const [googleSignInLoading, setGoogleSignInLoading] = useState(false);
  const [appleSignInLoading, setAppleSignInLoading] = useState(false);

  const googleSignIn = async () => {
    try {
      setGoogleSignInLoading(true);
      const user = await handleGoogleSignIn();
      if (!user) return;

      const { email, name, refreshToken, token, userId, lastName } = user;

      if (email) setEmail(email);

      if (refreshToken && token && userId && name) {
        // Map user: this is used to  save the record manually in out database because we are signin with google
        await handleUserMapping({
          display_name: name,
          user_auth_id: userId,
          mongo_pid: null,
        });

        // Fetch onboarding ID: it will tell is the onboarding complete or ot yet
        const { user_id: onboardingUserId } = await _fetchUserOnboardingId(
          userId
        );

        // Navigate
        router.dismissAll();
        router.replace(
          onboardingUserId ? screenRoutes.HOME : screenRoutes.ONBOARDING
        );

        console.log("onboardingUserId----->", onboardingUserId);

        // Save auth data: store the data in our local persist storage
        setAuthDataToStore({
          name,
          country: "",
          refreshToken,
          token,
          userId: onboardingUserId,
          isSocialLogin: true,
          lastName: lastName
        });
      }
      setGoogleSignInLoading(false);
    } catch (error) {
      setGoogleSignInLoading(false);
      console.log("Google sign-in error:", error);
    }
  };

  const appleSignIn = async () => {
    try {
      setAppleSignInLoading(true);
      const user = await signInWithApple();
      if (!user) return;
      showConsoleLogs("user-------_>", user);
      const { email, name, refreshToken, token, userId, lastName } = user;

      if (email) setEmail(email);

      if (refreshToken && token && userId) {
        // Map user: this is used to  save the record manually in out database because we are signin with google
        await handleUserMapping({
          display_name: name ?? "user",
          user_auth_id: userId,
          mongo_pid: null,
        });

        // Fetch onboarding ID: it will tell is the onboarding complete or ot yet
        const { user_id: onboardingUserId } = await _fetchUserOnboardingId(
          userId
        );

        // Navigate
        router.dismissAll();
        router.replace(
          onboardingUserId ? screenRoutes.HOME : screenRoutes.ONBOARDING
        );

        console.log("onboardingUserId----->", onboardingUserId);

        // Save auth data: store the data in our local persist storage
        setAuthDataToStore({
          name,
          country: "",
          refreshToken,
          token,
          userId: onboardingUserId,
          isSocialLogin: true,
          lastName: lastName
        });
      }
      setAppleSignInLoading(false);
    } catch (error) {
      setAppleSignInLoading(false);
      console.log("Apple sign-in error:", error);
    }
  };
  return (
    <CustomView style={{ flex: 1, backgroundColor: "black" }}>
      <ImageBackground
        source={require("@/assets/images/onboarding-page-image.png")}
        style={StyleSheet.absoluteFill}
        resizeMode="cover" // or "contain" or "stretch"
      >
        <CustomView style={styles.buttonContainer}>
          {Platform.OS === "ios" && (
            <SocialSignInButton
              type="apple"
              onPress={appleSignIn}
              customBtnText="Sign up with"
              containerStyle={styles.signUp}
              loading={appleSignInLoading}
            />
          )}
          <SocialSignInButton
            type="google"
            onPress={googleSignIn}
            customBtnText="Sign up with"
            containerStyle={styles.signUp}
            loading={googleSignInLoading}
          // textStyle={styles.btnText}
          />
          <CustomButton
            title="Sign up with email"
            containerStyle={styles.signUpEmail}
            onPress={() => router.push(screenRoutes.SIGNUP)}
          />
          <CustomText
            textColor="white"
            textAlignment="center"
            type="secondaryDefault"
            fontWeight="semibold"
            style={styles.bottomText}
          >
            Already have account?{" "}
            <CustomText
              textColor="primary"
              fontWeight="semibold"
              type="secondaryDefault"
              onPress={() => router.push(screenRoutes.LOGIN)}
            >
              Log in
            </CustomText>
          </CustomText>
        </CustomView>
      </ImageBackground>
    </CustomView>
  );
};

const styles = StyleSheet.create({});

export default FirstScreen;
