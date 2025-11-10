import React from "react";
import {
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import { CustomView } from "../custom-view/CustomView";
import { CustomText } from "../custom-text/CustomText";
import { CustomButton } from "../custom-button/CustomButton";
import { ss, useThemedStyle } from "@/theme";
import { styleProvider } from "./healthReminderModal.styles";
import { SVG } from "@/assets/svg/RootSVG";
import IconButton from "../icon-button/IconButton";

export const HealthReminderModal = ({ visible, onClose }) => {
  const styles = useThemedStyle(styleProvider);

  const handleClose = () => {
    onClose?.();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback>
        <CustomView style={styles.overlay}>
          <TouchableWithoutFeedback>
            <CustomView style={styles.modalContent}>
              <IconButton style={styles.iconButton} icon="x" onPress={handleClose} size={ss(30)} />
              <CustomView style={{ alignSelf: "center", marginBottom: 10 }}>
                <SVG.Warning />
              </CustomView>
              <CustomText
                textAlignment="center"
                type="subtitle"
                style={styles.title}
              >
                Health Reminder
              </CustomText>

              <CustomText
                textAlignment="center"
                type="medium"
                style={styles.title}
              >
                The NHS & NID recommend a minimum intake of 1,500 kcal for men.
                Prolonged intake below this may not be safe. Please consider
                consulting your doctor before starting.
              </CustomText>
              <CustomView style={styles.buttons}>
                <CustomButton
                  title="Ok"
                  onPress={handleClose}
                  containerStyle={styles.submitButton}
                />
              </CustomView>
            </CustomView>
          </TouchableWithoutFeedback>
        </CustomView>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default HealthReminderModal;
