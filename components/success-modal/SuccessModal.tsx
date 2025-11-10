import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Modal,
} from "react-native";
import { GreenTickAnimation } from "../green-tick-animation/GreenTickAnimation";
import IconButton from "../icon-button/IconButton";

const { width, height } = Dimensions.get("window");

interface SuccessModalProps {
  visible: boolean;
  onClose: () => void;
  message?: string;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  visible,
  onClose,
  message,
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Pressable style={styles.closeIcon} onPress={onClose}>
            <IconButton icon="x" size={22} color="#333" pointerEvents="none" />
          </Pressable>

          <GreenTickAnimation visible={visible} />

          <Text style={styles.message}>{message || "Success!"}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    height: height,
    width: width,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
    alignItems: "center",
    width: width * 0.8,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  closeIcon: {
    alignSelf: "flex-end",
    padding: 8,
  },
  message: {
    fontSize: 16,
    color: "#333",
    marginTop: 10,
    textAlign: "center",
  },
});