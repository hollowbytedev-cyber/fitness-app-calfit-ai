import { useTheme, useThemedStyle } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./customTextInput.styles";
import { CustomView } from "../custom-view/CustomView";
import ErrorText from "../error-text/ErrorText";
import { InputTitle } from "../input-title/InputTitle";

export interface CustomTextInputProps
  extends Pick<
    TextInputProps,
    | "value"
    | "onChangeText"
    | "placeholder"
    | "keyboardType"
    | "autoCapitalize"
    | "secureTextEntry"
  > {
  type?: "text" | "password";
  error?: string;
  containerStyle?: ViewStyle;
  title?: string;
  required?: boolean;
  titleStyle?: TextStyle;
  inputWrapperStyle?: ViewStyle;
  placeholderColor?: string;
  inputStyle?: TextStyle;
  editable?: boolean;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "sentences",
  type = "text",
  containerStyle,
  error,
  title,
  required,
  titleStyle,
  inputWrapperStyle,
  placeholderColor,
  inputStyle,
  editable,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <CustomView style={[{ width: "100%" }, containerStyle]}>
      {title && (
        <InputTitle
          title={title}
          containerStyle={styles.titleContainer}
          required={required}
          style={titleStyle}
        />
      )}

      <CustomView style={[styles.innerWrapper, inputWrapperStyle]}>
        <TextInput
          inputAccessoryViewID="test-number"
          editable={editable}
          allowFontScaling={false}
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={
            placeholderColor ? placeholderColor : theme.pallet.placeholder
          }
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          secureTextEntry={isPassword && !passwordVisible}
        />
        {isPassword && (
          <View style={styles.iconWrapper}>
            <IconButton
              icon={passwordVisible ? "eye" : "eye-off"}
              onPress={() => setPasswordVisible(!passwordVisible)}
            />
          </View>
        )}
      </CustomView>
      {error && (
        <CustomView>
          <ErrorText error={error} style={styles.error} />
        </CustomView>
      )}
    </CustomView>
  );
};

export default CustomTextInput;
