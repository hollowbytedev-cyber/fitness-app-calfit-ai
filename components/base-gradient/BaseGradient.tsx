import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";

import { useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./baseGradient.styles";

type GradientSelectItemProps = {
  onPress?: (x?: any) => void;
  containerStyle?: ViewStyle | ViewStyle[];
  innerContainerStyle?: ViewStyle | ViewStyle[];
  disabled?: boolean;
  children?: JSX.Element;
};

export const BaseGradient: React.FC<GradientSelectItemProps> = ({
  onPress,
  containerStyle,
  innerContainerStyle,
  disabled,
  children,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);

  return (
    <LinearGradient
      colors={theme.pallet.gradient as [string, string, ...string[]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.5, y: 0.5 }}
      style={[styles.gradientBorder, containerStyle]}
    >
      <TouchableOpacity
        style={[styles.innerWrapper, innerContainerStyle]}
        onPress={onPress}
        activeOpacity={0.7}
        disabled={disabled}
      >
        {children}
      </TouchableOpacity>
    </LinearGradient>
  );
};
