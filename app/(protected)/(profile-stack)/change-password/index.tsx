import React, { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";

import { Screen } from "@/components/screen/Screen";
import { CustomView } from "@/components/custom-view/CustomView";
import { CustomText } from "@/components/custom-text/CustomText";
import CustomButton from "@/components/custom-button/CustomButton";
import ControlledTextInput from "@/components/form-wrappers/ControlledTextInput";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { changePasswordSchema } from "@/constants/validationSchema";
import { changePasswordApi } from "@/api/apiFunctions";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./changePassword.styles";
import { showSuccessToast, showErrorToast } from "@/utils/toastUtils";

type ChangePasswordFormData = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

const initialValues: ChangePasswordFormData = {
  currentPassword: "",
  newPassword: "",
  confirmNewPassword: "",
};

const ChangePasswordScreen = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const methods = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: initialValues,
  });

  const handleSubmit = async (values: ChangePasswordFormData) => {
    try {
      setIsLoading(true);
      
      // Call the password change API
      await changePasswordApi({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });

      // Show success message
      showSuccessToast("Your password has been changed successfully!");
      
      // Reset form
      methods.reset();
      // Navigate back
      router.back();
    } catch (error) {
      console.error("Password change error:", error);
      showErrorToast("Failed to change password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = methods.handleSubmit(handleSubmit);

  return (
    <Screen ignoreTopInsets containerStyle={styles.container}>
      <PrimaryHeader title="Change Password" isShowRightBtn={false} />
      
      <CustomText type="title" style={styles.title}>
        Update Your Password
      </CustomText>
      <CustomText type="subtext" style={styles.subtitle}>
        Enter your current password and choose a new one
      </CustomText>

      <FormProvider {...methods}>
        <CustomView style={styles.inputContainer}>
          <ControlledTextInput
            name="currentPassword"
            placeholder="Current Password"
            type="password"
            autoCapitalize="none"
          />

          <ControlledTextInput
            name="newPassword"
            placeholder="New Password"
            type="password"
            autoCapitalize="none"
            containerStyle={styles.input}
          />

          <ControlledTextInput
            name="confirmNewPassword"
            placeholder="Confirm New Password"
            type="password"
            autoCapitalize="none"
            containerStyle={styles.input}
          />

          <CustomButton
            title="Change Password"
            onPress={onSubmit}
            isLoading={isLoading}
            containerStyle={styles.buttonContainer}
          />
        </CustomView>
      </FormProvider>
    </Screen>
  );
};

export default ChangePasswordScreen;
