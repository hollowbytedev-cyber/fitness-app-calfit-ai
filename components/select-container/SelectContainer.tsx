import { useTheme, useThemedStyle } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./selectContainer.styles";
import IconButton from "../icon-button/IconButton";
import { CustomText } from "../custom-text/CustomText";
import { BlurView } from "expo-blur";

export interface SelectContainerProps {
  title: string;
  arrowType?: "bottom" | "right";
  rightLabel?: string;
  containerStyle?: ViewStyle;
  onPress: () => void;
  titleStyle?: TextStyle;
  disableGradient?: boolean; // 👈 NEW PROP
  disabled?: boolean;
  isPremium?: boolean;
  subtitle?: string;
  iconComponent?: React.ReactElement;
  hideRightIcon?: boolean;
  rightLabelStyle?: TextStyle;
}

const SelectContainer: React.FC<SelectContainerProps> = ({
  title,
  arrowType = "bottom",
  rightLabel,
  containerStyle,
  onPress,
  titleStyle,
  disableGradient = true,
  disabled,
  isPremium = false,
  subtitle,
  iconComponent,
  hideRightIcon = false,
  rightLabelStyle,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  const iconName = arrowType === "right" ? "chevron-right" : "chevron-down";
  const Wrapper = disableGradient ? View : LinearGradient;

  const wrapperProps = disableGradient
    ? {
        style: [
          styles.noGradientWrapper,
          disabled && styles.disabled,
          containerStyle,
        ],
      }
    : {
        colors: theme.pallet.gradient as [string, string, ...string[]],
        start: { x: 0, y: 0 },
        end: { x: 0.5, y: 0.5 },
        style: [
          styles.gradientBorder,
          disabled && styles.disabled,
          containerStyle,
        ],
      };

  return (
    <Wrapper {...wrapperProps}>
      <TouchableOpacity
        style={[
          styles.innerWrapper,
          disableGradient && styles.disableGradientInnerWrapper,
        ]}
        onPress={onPress}
        disabled={disabled}
      >
        <CustomView
          style={[styles.textWrapper, !subtitle && styles.centerText]}
        >
          <CustomView row centerContentVertically>
            {iconComponent && iconComponent}
            <CustomText
              style={[
                styles.title,
                titleStyle,
                iconComponent && styles.iconText,
              ]}
            >
              {title}
            </CustomText>
          </CustomView>
          {subtitle && (
            <CustomText type="small" textColor="gray">
              {subtitle}
            </CustomText>
          )}
        </CustomView>

        <CustomView style={styles.rightSide}>
          {arrowType === "right" && rightLabel ? (
            <CustomText style={[styles.rightLabel, rightLabelStyle]}>
              {rightLabel}
            </CustomText>
          ) : null}
          {!hideRightIcon && (
            <IconButton icon={iconName} pointerEvents="none" />
          )}
        </CustomView>

        {/* PREMIUM OVERLAY */}
        {isPremium && (
          <BlurView
            intensity={3}
            tint="light"
            style={[StyleSheet.absoluteFillObject, styles.blur]}
          >
            <View style={styles.lockOverlay}>
              <IconButton icon="lock" size={24} color={theme.pallet.text} />
            </View>
          </BlurView>
        )}
      </TouchableOpacity>
    </Wrapper>
  );
};

export default SelectContainer;
