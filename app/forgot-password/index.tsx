import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import { z } from "zod";

import { Screen } from "@/components/screen/Screen";
import { CustomView } from "@/components/custom-view/CustomView";
import { CustomText } from "@/components/custom-text/CustomText";
import CustomButton from "@/components/custom-button/CustomButton";
import ControlledTextInput from "@/components/form-wrappers/ControlledTextInput";
import AuthHeader from "@/components/auth-header/AuthHeader";
import { forgotPasswordApi } from "@/api/apiFunctions";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./forgotPassword.styles";
import { showSuccessToast, showErrorToast } from "@/utils/toastUtils";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

const initialValues: ForgotPasswordFormData = {
  email: "",
};

const ForgotPasswordScreen = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const methods = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: initialValues,
  });

  const handleSubmit = async (values: ForgotPasswordFormData) => {
    try {
      setIsLoading(true);
      
      // Call the forgot password API
      await forgotPasswordApi(values.email);

      // Show success message
      showSuccessToast("If your email exists in our system, you will receive password reset instructions shortly.");
      
      // Reset form
      methods.reset();
      // Navigate back to login
      router.back();
    } catch (error) {
      console.error("Forgot password error:", error);
      showErrorToast("Failed to send password reset email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = methods.handleSubmit(handleSubmit);

  const handleBackToLogin = () => {
    router.back();
  };

  return (
    <Screen ignoreTopInsets containerStyle={styles.container}>
      <AuthHeader />
      
      <CustomText type="title" style={styles.title}>
        Forgot Password?
      </CustomText>
      <CustomText type="subtext" style={styles.subtitle}>
        Enter your email address and we'll send you instructions to reset your password
      </CustomText>

      <FormProvider {...methods}>
        <CustomView style={styles.inputContainer}>
          <ControlledTextInput
            name="email"
            placeholder="Your Email"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomButton
            title="Send Reset Link"
            onPress={onSubmit}
            isLoading={isLoading}
            containerStyle={styles.buttonContainer}
          />

          <CustomView style={styles.backToLoginContainer}>
            <TouchableOpacity onPress={handleBackToLogin}>
              <CustomText
                textColor="primary"
                isTextUnderLine
                textAlignment="center"
              >
                Back to Login
              </CustomText>
            </TouchableOpacity>
          </CustomView>
        </CustomView>
      </FormProvider>
    </Screen>
  );
};

export default ForgotPasswordScreen;
