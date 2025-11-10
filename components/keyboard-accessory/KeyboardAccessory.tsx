// components/KeyboardAccessory.tsx

import { useThemedStyle } from "@/theme";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { KeyboardAccessoryView } from "react-native-keyboard-accessory";
import { styleProvider } from "./KeyboardAccessory.styles";

interface KeyboardAccessoryProps {
  onDone: () => void;
  visible?: boolean;
}

export const KeyboardAccessory: React.FC<KeyboardAccessoryProps> = ({
  onDone,
  visible = true,
}) => {
  if (!visible) return null;
  const styles = useThemedStyle(styleProvider);

  return (
    <KeyboardAccessoryView alwaysVisible={true} androidAdjustResize>
      <View style={styles.container}>
        <TouchableOpacity onPress={onDone}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAccessoryView>
  );
};
