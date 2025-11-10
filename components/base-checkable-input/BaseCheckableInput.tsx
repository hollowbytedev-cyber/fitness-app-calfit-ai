import React, { useState } from "react";
import { StyleProp, TouchableOpacity, ViewStyle } from "react-native";
import { styleProvider } from "./baseCheckableInput.styles";
import { useThemedStyle } from "@/theme";

export interface BaseCheckableProps {
  onChange?: (isChecked: boolean) => void;
  isChecked?: boolean;
  renderCheckable: (isChecked: boolean) => React.ReactElement;
  disabled?: boolean;
  shadow?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export const BaseCheckableInput: React.FC<BaseCheckableProps> = ({
  onChange,
  isChecked: isPropsChecked,
  renderCheckable,
  disabled,
  containerStyle,
}) => {
  const styles = useThemedStyle(styleProvider);
  const [isLocalChecked, setLocalChecked] = useState(false);

  const isChecked = isPropsChecked ?? isLocalChecked;

  const onCheckboxPressed = () => {
    setLocalChecked(!isChecked);
    onChange?.(!isChecked);
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onCheckboxPressed}
      style={[styles.checkableContainer, containerStyle]}
    >
      {renderCheckable(isChecked)}
    </TouchableOpacity>
  );
};
