import React from "react";
import {
  ImageProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

import { useTheme, useThemedStyle } from "@/theme";
import { CustomImage } from "../custom-image/CustomImage";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./gradientSelectItem.styles";

type GradientSelectItemProps = {
  label: string;
  subtitle?: string;
  isSelected: boolean;
  onPress: (x?: any) => void;
  containerStyle?: ViewStyle;
  disabled?: boolean;
  imageUrl?: ImageProps["source"];
  imageDirection?: "left" | "right"; // 🆕
  children?: JSX.Element;
  rightText?: string;
  isBigImage?: boolean;
  titleStyle?: TextStyle;
};

const GradientSelectItem: React.FC<GradientSelectItemProps> = ({
  label,
  subtitle,
  isSelected,
  onPress,
  containerStyle,
  disabled,
  children,
  imageUrl,
  imageDirection = "left",
  rightText,
  isBigImage = false,
  titleStyle,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  const isImageRight = imageDirection === "right";

  return (
    <TouchableOpacity
      style={[
        styles.innerWrapper,
        isSelected && styles.selectedInnerWrapper,
        containerStyle,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <View
        style={[
          styles.contentWrapper,
          isImageRight ? styles.flexRight : styles.flexLeft,
        ]}
      >
        {imageUrl && (
          <CustomImage
            source={imageUrl}
            containerStyle={isBigImage ? styles.bigImage : styles.image}
            resizeMode="contain"
          />
        )}

        <View style={styles.textWrapper}>
          <CustomText
            style={[
              styles.title,
              isSelected && styles.selectedText,
              isBigImage && styles.boldTitle,
              titleStyle,
            ]}
            numberOfLines={1}
          >
            {label}
          </CustomText>
          {subtitle && (
            <CustomText
              // type="subtitle"
              style={[styles.subtitle, isSelected && styles.selectedText]}
            >
              {subtitle}
            </CustomText>
          )}
        </View>

        {rightText && (
          <CustomText
            style={[styles.rightText, isSelected && styles.selectedText]}
          >
            {rightText}
          </CustomText>
        )}
      </View>

      {children}
    </TouchableOpacity>
  );
};

export default React.memo(GradientSelectItem);
