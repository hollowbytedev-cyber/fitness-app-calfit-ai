import { styleProvider } from "./radioButton.styles";
import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import {
  BaseCheckableInput,
  BaseCheckableProps,
} from "../base-checkable-input/BaseCheckableInput";
import { useThemedStyle } from "@/theme";

interface RadioButtonProps extends Omit<BaseCheckableProps, "renderCheckable"> {
  title?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  title,
  containerStyle,
  ...props
}) => {
  const styles = useThemedStyle(styleProvider);

  const checkable = (isChecked: boolean) => {
    return (
      <View style={[styles.container, containerStyle ?? {}]}>
        <View style={styles.circle}>
          {isChecked && <View style={styles.fillCircle}></View>}
        </View>
        {/* {!!title && <CheckableInputTitle title={title} isChecked={isChecked} />} */}
      </View>
    );
  };

  return <BaseCheckableInput {...props} renderCheckable={checkable} />;
};
