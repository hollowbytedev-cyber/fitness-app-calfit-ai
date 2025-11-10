import React, { useEffect } from "react";
import {
  Modal,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useForm, FormProvider } from "react-hook-form";
import { CustomView } from "../custom-view/CustomView";
import { CustomText } from "../custom-text/CustomText";
import { CustomButton } from "../custom-button/CustomButton";
import ControlledTextInput from "../form-wrappers/ControlledTextInput";
import { ss, useThemedStyle } from "@/theme";
import { styleProvider } from "./DeleteProfileConfirmation.styles";
import IconButton from "../icon-button/IconButton";

interface DeleteProfileConfirmationProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  title?: string;
  description?: string;
  loading?: boolean;
}

export const DeleteProfileConfirmation: React.FC<DeleteProfileConfirmationProps> = ({
  visible,
  onClose,
  onConfirm,
  title,
  description,
  loading=false,
}) => {
  const styles = useThemedStyle(styleProvider);
//   const [isLoading, setIsLoading] = React.useState(false);

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback>
        <CustomView style={styles.overlay}>
          <CustomView style={styles.container}>
            <CustomView style={styles.modalContent}>
              <CustomView row spaceBetween>
                <CustomText type="subtitle" style={styles.title}>
                  {title}
                </CustomText>
                <IconButton icon="x" size={ss(25)} onPress={handleClose} />
              </CustomView>
              <CustomText textColor="gray">{description}</CustomText>
              <CustomButton
                title="Delete Account"
                type="lightBG"
                onPress={onConfirm}
                containerStyle={styles.deleteBtn}
                textStyle={styles.deleteButtonTxt}
                disabled={loading}
              />
            </CustomView>
          </CustomView>
        </CustomView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default DeleteProfileConfirmation;
