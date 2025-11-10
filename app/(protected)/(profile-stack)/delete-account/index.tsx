import { CustomText } from "@/components/custom-text/CustomText";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { styleProvider } from "./deleteAccount.styles";
import { CustomView } from "@/components/custom-view/CustomView";
import CustomButton from "@/components/custom-button/CustomButton";
import { useAuth } from "@/store/auth";
import { useRouter } from "expo-router";
import {
  BottomSheetDropdown,
  DropdownItem,
} from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import CustomTextInput from "@/components/custom-text-input/CustomTextInput";
import { showErrorToast, showSuccessToast } from "@/utils/toastUtils";
import { deleteAccountApi } from "@/api/apiFunctions";
import { CustomKeyboardAwareScrollView } from "@/components/custom-keyboard-aware-scroll-view/CustomKeyboardAwareScrollView";
import { TouchableWithoutFeedback, Keyboard } from "react-native";
import { useRef } from "react";
import { DropdownRef } from "@/components/bottom-sheet-dropdown/BottomSheetDropdown";
import { deleteAccountReasons } from "@/utils/constants";
import DeleteProfileConfirmation from "@/components/delete-profile-confirm-modal/DeleteProfileConfirmation";

const DeleteAccount = () => {
  const styles = useThemedStyle(styleProvider);
  const { logout } = useAuth((state) => state);
  const router = useRouter();

  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const dropdownRef = useRef<DropdownRef>(null);

  const handleDeleteAccount = async () => {
    if (!selectedReason) {
      showErrorToast("Please select a reason for deleting your account");
      return;
    }
    setIsConfirmed(true);
  };

  const handleDeleteConfirmed = async () => {
    setIsConfirmed(false);
    setIsLoading(true);
    try {
      await deleteAccountApi(selectedReason!);

      showSuccessToast("Account deleted successfully");
      logout();
      router.replace("/splash");
    } catch (error) {
      showErrorToast("Failed to delete account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen screenWithDefaultHorizontalPadding>
      <PrimaryHeader title="Delete Account" isShowRightBtn={false} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <CustomKeyboardAwareScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <CustomView style={styles.mainContainer}>
            <CustomView style={styles.warningContainer}>
              <CustomText type="title" style={styles.warningTitle}>
                ⚠️ Warning
              </CustomText>
              <CustomText style={styles.warningText}>
                This action cannot be undone. Deleting your account will
                permanently remove all your data, including:
              </CustomText>
            </CustomView>

            <CustomView style={styles.formContainer}>
              <CustomView style={styles.dropdownContainer}>
                <CustomText type="subtitle" style={styles.dropdownLabel}>
                  Why are you deleting your account?{" "}
                  <CustomText style={styles.required}>*</CustomText>
                </CustomText>
                <BottomSheetDropdown
                  ref={dropdownRef}
                  items={deleteAccountReasons}
                  selectedValues={selectedReason}
                  onSelect={(value) => {
                    setSelectedReason(value as string);
                    Keyboard.dismiss(); // Dismiss keyboard when option is selected
                  }}
                  placeholder="Select a reason"
                  label="Reason for deletion"
                  containerStyle={styles.dropdown}
                />
              </CustomView>
            </CustomView>

            <CustomView style={styles.buttonContainer}>
              <CustomButton
                title="Cancel"
                onPress={() => router.back()}
                isLoading={false}
                containerStyle={styles.cancelButton}
                textStyle={styles.cancelButtonText}
              />
              <CustomButton
                title="Delete Account"
                onPress={handleDeleteAccount}
                isLoading={isLoading}
                containerStyle={styles.deleteButton}
                textStyle={styles.deleteButtonText}
              />
            </CustomView>
          </CustomView>
        </CustomKeyboardAwareScrollView>
      </TouchableWithoutFeedback>
      <CustomView>
        <DeleteProfileConfirmation
          visible={isConfirmed}
          title="Delete Account?"
          description="Are you sure you want to delete this account?
          Once deleted, all associated data will be permanently lost."
          onConfirm={handleDeleteConfirmed}
          onClose={() => setIsConfirmed(false)}
        />
      </CustomView>
    </Screen>
  );
};

export default DeleteAccount;
