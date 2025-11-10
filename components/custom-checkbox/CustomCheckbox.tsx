// import { CheckableInputTitle } from "../checkable-input-title/CheckableInputTitle";
import React from "react";
import { Pressable, StyleProp, TextStyle, View, ViewStyle } from "react-native";
import {
  BaseCheckableInput,
  BaseCheckableProps,
} from "../base-checkable-input/BaseCheckableInput";
import { CustomText } from "../custom-text/CustomText";
import { InputTitle } from "../input-title/InputTitle";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./CustomCheckbox.styles";
import { CustomView } from "../custom-view/CustomView";
interface CheckBoxProps extends Omit<BaseCheckableProps, "renderCheckable"> {
  title: string;
  labelColor?: string;
  checkBoxColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  labelStyle?: TextStyle;
}

export const CustomCheckBox: React.FC<CheckBoxProps> = ({
  title,
  labelColor,
  checkBoxColor,
  containerStyle,
  labelStyle,
  ...props
}) => {
  const styles = useThemedStyle(styleProvider);

  const checkable = (isChecked: boolean) => {
    return (
      <CustomView style={[containerStyle]} row>
        <CustomView
          // onPress={onToggleComplete}
          style={[
            styles.checkbox,
            isChecked ? styles.checkboxSelected : styles.checkboxUnselected,
          ]}
        >
          {isChecked && <CustomText style={styles.checkmark}>✓</CustomText>}
        </CustomView>
        <InputTitle
          title={title}
          containerStyle={[styles.label]}
          style={styles.label}
        />
      </CustomView>
    );
  };

  return <BaseCheckableInput {...props} renderCheckable={checkable} />;
};
