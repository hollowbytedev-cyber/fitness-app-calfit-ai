import { useThemedStyle } from "@/theme";
import React from "react";
import { Text, TextStyle, StyleProp } from "react-native";
import { styleProvider } from "./errorText.styles";
import { CustomText } from "../custom-text/CustomText";

interface ErrorTextProps {
  error?: string;
  style?: StyleProp<TextStyle>;
}

const ErrorText: React.FC<ErrorTextProps> = ({ error, style }) => {
  if (!error) return null;

  const styles = useThemedStyle(styleProvider);

  return (
    <CustomText type="subtext" style={[styles.errorText, style]}>
      {error}
    </CustomText>
  );
};

export default ErrorText;
