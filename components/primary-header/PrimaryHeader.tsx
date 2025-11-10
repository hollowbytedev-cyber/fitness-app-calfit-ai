import React, { Children } from "react";
import { ViewStyle } from "react-native";
import { useRouter } from "expo-router";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import CustomButton from "../custom-button/CustomButton";
import { CustomText } from "../custom-text/CustomText";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./primaryHeader.styles";

interface PrimaryHeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightBtnText?: string;
  isShowRightBtn?: boolean;
  onPressRightBtn?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  isRightBtnLoading?: boolean;
  isRightBtnDisabled?: boolean;
  children?: React.ReactNode;
leftSectionStyle?: ViewStyle;
}

const PrimaryHeader: React.FC<PrimaryHeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightBtnText = "Save",
  isShowRightBtn = true,
  onPressRightBtn,
  leftIcon,
  rightIcon,
  containerStyle,
  isRightBtnLoading,
  isRightBtnDisabled,
  children,
  leftSectionStyle,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  return (
    <CustomView style={[styles.container, containerStyle]}>
      {/* Left Section */}
      <CustomView style={[styles.leftSection, leftSectionStyle]}>
        {leftIcon
          ? leftIcon
          : showBackButton && (
              <IconButton
                icon="chevron-left"
                size={ss(20)}
                color={theme.pallet.white}
                style={styles.backButton}
                onPress={handleBackPress}
              />
            )}
      </CustomView>
      {children}
      {/* Center Title */}
      <CustomView style={styles.centerSection}>
        <CustomText numberOfLines={1} style={styles.title}>
          {title}
        </CustomText>
      </CustomView>

      {/* Right Section */}
      <CustomView style={styles.rightSection}>
        {rightIcon
          ? rightIcon
          : isShowRightBtn && (
              <CustomButton
                title={
                  isRightBtnDisabled || isRightBtnLoading
                    ? ""
                    : rightBtnText ?? ""
                }
                onPress={onPressRightBtn}
                containerStyle={styles.btnContainer}
                isLoading={isRightBtnLoading}
                disabled={isRightBtnDisabled}
                type="outline"
              />
            )}
      </CustomView>
    </CustomView>
  );
};

export default PrimaryHeader;
