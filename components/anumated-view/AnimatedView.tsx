import React from "react";
import { ViewStyle, StyleProp } from "react-native";
import Animated, { FadeInDown, FadeOut } from "react-native-reanimated";

interface CustomAnimatedViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  index?: number;
  delayPerIndex?: number;
}

export const CustomAnimatedView: React.FC<CustomAnimatedViewProps> = ({
  children,
  style,
  index = 0,
  delayPerIndex = 150,
}) => {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * delayPerIndex)
        .duration(400)
        .springify()}
      exiting={FadeOut}
      style={style}
    >
      {children}
    </Animated.View>
  );
};
