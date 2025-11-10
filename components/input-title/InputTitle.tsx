import { styleProvider } from "./inputTitle.styles";
import { RequiredAsterisk } from "../required-asterisk/RequiredAsterisk";
import React from "react";
import { StyleProp, TextProps, View, ViewStyle } from "react-native";
import { useThemedStyle } from "@/theme";
import { CustomText } from "../custom-text/CustomText";

export interface InputTitleProps extends TextProps {
  title: string;
  required?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export const InputTitle: React.FC<InputTitleProps> = ({
  title,
  style: propStyle,
  required = false,
  containerStyle,
  ...props
}) => {
  const styles = useThemedStyle(styleProvider);
  return (
    <View style={[styles.container, containerStyle ?? {}]}>
      <CustomText
        fontWeight="semibold"
        type="medium"
        style={[styles.title, propStyle ?? {}]}
        {...props}
      >
        {title}
      </CustomText>
      {required ? (
        <View style={styles.asterisk}>
          <RequiredAsterisk />
        </View>
      ) : null}
    </View>
  );
};
