import React from "react";
import {
  Text,
  View,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./pill.styles";
import { CustomText } from "../custom-text/CustomText";

interface PillProps {
  label: string;
  onPress?: (event: GestureResponderEvent) => void;
  icon?: React.ReactNode;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export const Pill: React.FC<PillProps> = ({
  label,
  onPress,
  icon,
  backgroundColor,
  textColor,
  style,
  textStyle,
  disabled = false,
}) => {
  const styles = useThemedStyle(styleProvider);

  const containerStyle: ViewStyle[] = [
    styles.container,
    backgroundColor ? { backgroundColor } : undefined,
    disabled ? styles.disabled : undefined,
    style,
  ].filter(Boolean) as ViewStyle[];

  const labelStyle: TextStyle[] = [
    styles.label,
    textColor ? { color: textColor } : undefined,
    textStyle,
  ].filter(Boolean) as TextStyle[];

  const content = (
    <View style={containerStyle}>
      {icon && <View style={styles.icon}>{icon}</View>}
      <CustomText style={labelStyle} numberOfLines={1}>
        {label}
      </CustomText>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} disabled={disabled}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};
