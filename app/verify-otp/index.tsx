import React, { useEffect, useMemo, useState } from "react";
import {
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Screen } from "@/components/screen/Screen";
import AuthHeader from "@/components/auth-header/AuthHeader";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import CustomButton from "@/components/custom-button/CustomButton";
import { useThemedStyle } from "@/theme";
import { Colors } from "@/constants/Colors";
import { useRouter, useLocalSearchParams } from "expo-router";
import { screenRoutes } from "@/constants/screenRoutes";
import { useAuth } from "@/store/auth";
import { styleProvider } from "./verify-otp.styles";
import { OtpInput } from "react-native-otp-entry";
import {
  loginApi,
  resendEmailOtpApi,
  verifyEmailOtpApi,
} from "@/api/apiFunctions";

const COOLDOWN_SECONDS = 300;

const VerifyOTPScreen = () => {
  const router = useRouter();
  const styles = useThemedStyle(styleProvider);
  const params = useLocalSearchParams<{ email?: string; password?: string; flow?: string }>();

  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [cooldown, setCooldown] = useState<number>(COOLDOWN_SECONDS);

  const targetEmail = useMemo(() => params.email || "", [params.email]);

  const formatCooldownTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const requestOtp = async () => {
      try {
        if (!targetEmail) return;
        await resendEmailOtpApi({ email: targetEmail });
        setCooldown(COOLDOWN_SECONDS);
      } catch { }
    };
    if (params.flow === "login") {
      requestOtp();
    }
  }, [targetEmail]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  const handleVerify = async () => {
    try {
      setIsVerifying(true);
      await verifyEmailOtpApi({ email: targetEmail, otp: code });

      const password = params.password as string | undefined;
      if (password) {
        const auth = await loginApi({ email: targetEmail, password });
        const loginToStore = useAuth.getState().login;
        loginToStore(
          auth.access_token,
          auth.refresh_token,
          auth?.user_id,
          auth?.first_name,
          auth?.country,
          false,
          auth?.last_name
        );
        useAuth.getState().setEmail(targetEmail)
        router.dismissAll();
        router.replace(auth?.user_id ? screenRoutes.HOME : screenRoutes.ONBOARDING);
      } else {
        router.dismissAll();
        router.replace(screenRoutes.LOGIN);
      }
    } catch {
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    try {
      await resendEmailOtpApi({ email: targetEmail });
      setCooldown(COOLDOWN_SECONDS);
    } catch { }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Screen containerStyle={styles.container}>
          <AuthHeader showRightText={false} />
          <CustomText type="title" style={styles.title}>
            Verify your email
          </CustomText>
          <CustomText type="subtext" style={styles.subtitle}>
            Enter the 6-digit code sent to {targetEmail || "your email"}
          </CustomText>

          <CustomView style={styles.otpContainer}>
            <OtpInput
              type="numeric"
              numberOfDigits={6}
              focusColor={Colors.light.primaryBtn}
              onTextChange={setCode}
              autoFocus
              theme={{
                pinCodeContainerStyle: styles.otpBox,
                pinCodeTextStyle: styles.otpText,
                focusStickStyle: styles.focusStick,
                focusedPinCodeContainerStyle: styles.otpBoxFocused,
              }}
            />
          </CustomView>

          <CustomButton
            title="Verify"
            onPress={handleVerify}
            containerStyle={styles.verifyBtn}
            isLoading={isVerifying}
            disabled={code.length !== 6}
          />

          <CustomView style={styles.resendRow}>
            <CustomText type="subtext">Didn't receive the code?</CustomText>
            <TouchableOpacity onPress={handleResend}>
              <CustomText>
                {cooldown > 0 ? `Resend in ${formatCooldownTime(cooldown)}` : "Resend"}
              </CustomText>
            </TouchableOpacity>
          </CustomView>
        </Screen>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

export default VerifyOTPScreen;
