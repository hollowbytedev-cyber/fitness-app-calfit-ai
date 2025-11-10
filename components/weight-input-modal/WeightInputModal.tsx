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
import { useThemedStyle } from "@/theme";
import {styleProvider} from "./weightInputModal.styles";
import { zodResolver } from "@hookform/resolvers/zod";
import { weightSchema } from "@/constants/validationSchema";

interface WeightInputModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (value: number) => Promise<void> | void;
  title?: string;
  placeholder?: string;
}

interface FormData {
  weight: number;
}

export const WeightInputModal: React.FC<WeightInputModalProps> = ({
  visible,
  onClose,
  onSubmit,
  title = "Enter Weight",
  placeholder = "0.00",
}) => {
  const styles = useThemedStyle(styleProvider);
  const [isLoading, setIsLoading] = React.useState(false);

  const methods = useForm<FormData>({
    defaultValues: { weight: 0 },
    resolver: zodResolver(weightSchema),
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (visible) {
      reset({ weight: 0 });
    }
  }, [visible, reset]);

  const onFormSubmit = async (data: FormData) => {
    console.log("data", data)
    try {
      setIsLoading(true);
      await onSubmit(data.weight);
      onClose();
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback>
        <CustomView style={styles.overlay}>
          <TouchableWithoutFeedback>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={styles.container}
            >
              <CustomView style={styles.modalContent}>
                <CustomText type="subtitle" style={styles.title}>
                  {title}
                </CustomText>

                <FormProvider {...methods}>
                  <ControlledTextInput
                    name="weight"
                    placeholder={placeholder}
                    keyboardType="numeric"
                    containerStyle={styles.input}
                    // rules={{ required: "This field is required" }}
                  />
                </FormProvider>

                <CustomView style={styles.buttons}>
                  <CustomButton
                    title="Cancel"
                    type="primary"
                    onPress={handleClose}
                    containerStyle={styles.cancelButton}
                    disabled={isLoading}
                    textStyle={styles.cancelButtonTxt}
                  />
                  <CustomButton
                    title="Submit"
                    onPress={handleSubmit(onFormSubmit)}
                    containerStyle={styles.submitButton}
                    isLoading={isLoading}
                  />
                </CustomView>
              </CustomView>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </CustomView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default WeightInputModal;