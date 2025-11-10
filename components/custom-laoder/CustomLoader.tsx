import { useThemedStyle } from "@/theme";
import React from "react";
import { ActivityIndicator, StyleSheet, View, ViewStyle } from "react-native";
import { styleProvider } from "./customloader.styles";

interface CustomLoaderProps {
  size?: "small" | "large";
  color?: string;
  containerStyle?: ViewStyle;
  fullScreen?: boolean;
}

export const CustomLoader: React.FC<CustomLoaderProps> = ({
  size = "small",
  color,
  containerStyle,
  fullScreen = false,
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <View
      style={[
        styles.container,
        fullScreen && styles.fullScreen,
        containerStyle,
      ]}
    >
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};
