import { ss, useThemedStyle } from "@/theme";
import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./custombutton.styles";
import { CustomView } from "../custom-view/CustomView";
import IconButton, {
  IconButtonProps,
  IconLibrary,
  IconName,
} from "../icon-button/IconButton";

interface BaseButtonProps {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  type?: "primary" | "outline" | "lightBG";
  disabled?: boolean;
  isLoading?: boolean;
  textType?: Parameters<typeof CustomText>[0]["type"];
  textAlignment?: "left" | "center" | "right";
  isTextUnderLine?: boolean;
  loaderColor?: string;
  iconColor?: string;
  iconSize?: number;
  iconPosition?: "left" | "right";
  customIcon?: ReactNode; // 👈 NEW custom icon option
  iconContainerStyle?: StyleProp<ViewStyle>
  iconStyle?: StyleProp<ViewStyle>
}

type ButtonProps<T extends IconLibrary = "Feather"> = BaseButtonProps & {
  iconLibrary?: T;
  iconName?: IconName<T>;
};

export const CustomButton = <T extends IconLibrary = "Feather">({
  title,
  onPress,
  containerStyle,
  textStyle,
  type = "primary",
  disabled = false,
  isLoading = false,
  textType = "defaultSemiBold",
  textAlignment = "center",
  isTextUnderLine = false,
  loaderColor,
  iconName,
  iconLibrary,
  iconColor,
  iconSize = ss(18),
  iconPosition = "left",
  customIcon, // 👈 Destructure customIcon
  iconContainerStyle,
  iconStyle,
}: ButtonProps<T>) => {
  const styles = useThemedStyle(styleProvider);
  const isButtonDisabled = disabled || isLoading;

  const renderIcon = () => {
    if (customIcon) {
      return <CustomView style={[styles.icon, iconContainerStyle]}>{customIcon}</CustomView>; // 👈 Use custom icon if provided
    }
    if (iconName) {
      return (
        <IconButton
          pointerEvents="none"
          icon={iconName as any}
          iconLibrary={iconLibrary}
          size={iconSize}
          color={
            iconColor ||
            (type === "primary"
              ? styles.primaryBtnText.color
              : type === "outline"
              ? styles.outlineBtnText.color
              : styles.lightBgBtnText.color)
          }
          style={[styles.icon, iconStyle]}
        />
      );
    }
    return null;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isButtonDisabled}
      style={[
        styles.base,
        type === "primary" && styles.primary,
        type === "outline" && styles.outline,
        type === "lightBG" && styles.lightBgBtn,
        isButtonDisabled && styles.disabled,
        containerStyle,
      ]}
      activeOpacity={0.7}
    >
      {isLoading ? (
        <CustomView style={styles.loadingContainer}>
          <ActivityIndicator
            size="small"
            color={
              loaderColor ||
              (type === "primary"
                ? styles.primaryBtnText?.color
                : type === "outline"
                ? styles.outlineBtnText?.color
                : styles.lightBgBtnText?.color)
            }
          />
          {!!title && (
            <CustomText
              type={textType}
              style={[
                styles.loadingText,
                type === "primary" && styles.primaryBtnText,
                type === "outline" && styles.outlineBtnText,
                type === "lightBG" && styles.lightBgBtnText,
                textStyle,
              ]}
              textAlignment={textAlignment}
            >
              {title}
            </CustomText>
          )}
        </CustomView>
      ) : (
        <CustomView style={styles.contentContainer}>
          {iconPosition === "left" && renderIcon()}
          <CustomText
            type={textType}
            style={[
              type === "primary" && styles.primaryBtnText,
              type === "outline" && styles.outlineBtnText,
              type === "lightBG" && styles.lightBgBtnText,
              textStyle,
            ]}
            textAlignment={textAlignment}
            isTextUnderLine={isTextUnderLine}
          >
            {title}
          </CustomText>
          {iconPosition === "right" && renderIcon()}
        </CustomView>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
