import { ss, useTheme, useThemedStyle } from "@/theme";
import { useRouter } from "expo-router";
import React from "react";
import { TextStyle, TouchableOpacity, View } from "react-native";
import { CustomText } from "../custom-text/CustomText";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./authHeader.styles";

interface AuthHeaderProps {
  showBackButton?: boolean;
  showRightText?: boolean;
  onBackPress?: () => void;
  onPressRightText?: () => void;
  children?: React.ReactNode;
  rightText?: string;
  rightTextStyle?: TextStyle;
  isShowCrossIcon?: boolean;
  onPressCrossIcon?: () => void;
}

const AuthHeader: React.FC<AuthHeaderProps> = ({
  showBackButton = true,
  showRightText = true,
  onBackPress,
  onPressRightText,
  children,
  rightText = "Need Help?",
  rightTextStyle,
  isShowCrossIcon,
  onPressCrossIcon,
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

  const handleHelpPress = () => {
    if (onPressRightText) {
      onPressRightText();
    }
  };

  return (
    <View style={styles.header}>
      {showBackButton && (
        <IconButton
          icon="chevron-left"
          size={ss(20)}
          color={theme.pallet.white}
          style={styles.backButton}
          onPress={handleBackPress}
        />
      )}

      <View style={styles.centerContent}>{children}</View>
      {showRightText ? (
        <TouchableOpacity onPress={handleHelpPress}>
          <CustomText style={[styles.helpText, rightTextStyle]}>
            {rightText}
          </CustomText>
        </TouchableOpacity>
      ) : isShowCrossIcon ? (
        <IconButton
          icon="x"
          size={ss(20)}
          color={theme.pallet.white}
          style={styles.backButton}
          onPress={onPressCrossIcon}
        />
      ) : (
        <View style={styles.spacer} /> 
      )}
    </View>
  );
};

export default AuthHeader;
