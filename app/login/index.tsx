import { _fetchUserOnboardingId } from "@/api/apiFunctions";
import AuthHeader from "@/components/auth-header/AuthHeader";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import ControlledTextInput from "@/components/form-wrappers/ControlledTextInput";
import { Screen } from "@/components/screen/Screen";
import SocialSignInButton from "@/components/social-sign-in-btns/SocialSignInButtons";
import { screenRoutes } from "@/constants/screenRoutes";
import { loginSchema } from "@/constants/validationSchema";
import { signInWithApple } from "@/services/AppleAuth.ios";
import { handleGoogleSignIn } from "@/services/googleAuth";
import { useAuth } from "@/store/auth";
import { useThemedStyle } from "@/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Platform, TouchableOpacity, Linking } from "react-native";
import { z } from "zod";
import { styleProvider } from "./login.styles";
import { useLogin } from "./useLogin";
import { axiosInstance } from "@/api/axiosConfiguration";
import { showErrorToast } from "@/utils/toastUtils";

type LoginFormData = z.infer<typeof loginSchema>;
const initialValues = {
  email: "",
  password: "",
};

const LoginScreen = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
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

  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: initialValues,
  });

  const handleSubmit = async () => {
    try {
      await methods.handleSubmit(async (values) => {
        try {
          const res = await handleLogin(values);
          console.log("values--->", res);
          setEmail(values.email);
          console.log("values.email----->", values.email);
          if (res.user_id) {
            router.dismissAll();
            router.replace(screenRoutes.HOME);
          } else {
            router.dismissAll();
            router.replace(screenRoutes.ONBOARDING);
          }
          // completeOnboardingAndLogin("ds");
        } catch (err: any) {
          const detail = err?.response?.data?.detail;
          const status = err?.response?.status;
          const error_code = typeof detail === 'object' ? detail?.error_code : undefined;
          if (status === 400 && error_code === 'email_not_confirmed') {
            setEmail(values.email);
            router.push({ pathname: screenRoutes.VERIFY_OTP, params: { email: values.email, password: values.password, flow: 'login' } });
            return;
          }
          throw err;
        }
      })();
    } catch (error: any) {
      console.log("error----->22", error);
      // showErrorToast(JSON.stringify(error.message));
    }
  };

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
      console.log("user-------_>", user);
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

  const handleHelpPress = async () => {
    try {
      const email = 'developer@physiiq.com';
      const subject = 'Login Support - CalfitAI Mobile';
      const body = 'Hi,\n\nI need help with logging in:\n\n';

      const emailUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      const canOpen = await Linking.canOpenURL(emailUrl);
      if (canOpen) {
        await Linking.openURL(emailUrl);
      } else {
        showErrorToast('Please contact us directly at developer@physiiq.com');
      }
    } catch (error) {
      showErrorToast('Unable to open email client. Please contact us at developer@physiiq.com');
    }
  };

  // const handleForgotPassword = async () => {
  //   const email = getValues("email");

  //   if (!email) {
  //     Alert.alert(
  //       "Email Required",
  //       "Please enter your email address to reset your password."
  //     );
  //     return;
  //   }

  //   try {
  //     await forgotPassword(email);
  //     Alert.alert(
  //       "Password Reset",
  //       "If your email exists in our system, you will receive password reset instructions shortly."
  //     );
  //   } catch (err) {
  //     console.error("Forgot password error:", err);
  //   }
  // };

  return (
    <Screen ignoreTopInsets containerStyle={styles.container}>
      <AuthHeader onPressRightText={handleHelpPress} />
      <CustomText type="title" style={styles.title}>
        Welcome Back!
      </CustomText>
      <CustomText type="subtext">
        Enter your details to log in to your account
      </CustomText>
      <FormProvider {...methods}>
        <CustomView style={styles.inputContainer}>
          <ControlledTextInput
            name="email"
            placeholder="Your Email"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <ControlledTextInput
            name="password"
            placeholder="Your Password"
            type="password"
            containerStyle={styles.input}
          />

          <TouchableOpacity onPress={() => router.push(screenRoutes.FORGOT_PASSWORD)}>
            <CustomText
              textColor="primary"
              isTextUnderLine
              textAlignment="right"
              style={styles.forgetPassword}
            >
              Forget Password?
            </CustomText>
          </TouchableOpacity>
          <CustomButton
            title="Login"
            onPress={handleSubmit}
            isLoading={loading}
          />
        </CustomView>
      </FormProvider>

      <CustomView style={styles.bottomContainer}>
        <CustomText textAlignment="center" type="subtext">
          Or Use Other Options
        </CustomText>
        {Platform.OS === "ios" && (
          <SocialSignInButton
            type="apple"
            onPress={appleSignIn}
            customBtnText="Continue with"
            containerStyle={styles.btnContainer}
            loading={appleSignInLoading}
          />
        )}
        <SocialSignInButton
          type="google"
          onPress={googleSignIn}
          customBtnText="Continue with"
          containerStyle={styles.btnContainer}
          loading={googleSignInLoading}
        />
      </CustomView>
    </Screen>
  );
};

export default LoginScreen;
