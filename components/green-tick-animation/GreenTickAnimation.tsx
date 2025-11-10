import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

export const GreenTickAnimation = ({
  visible = true,
}: {
  visible: boolean;
}) => {
  const circleProgress = useSharedValue(0);
  const checkmarkProgress = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      circleProgress.value = withTiming(1, {
        duration: 500,
        easing: Easing.out(Easing.ease),
      });

      checkmarkProgress.value = withTiming(1, {
        duration: 400,
        easing: Easing.out(Easing.ease),
        // delay: 400, // delay to play after circle
      });
    } else {
      // Reset animation
      checkmarkProgress.value = withTiming(0, {
        duration: 200,
        easing: Easing.in(Easing.ease),
      });

      circleProgress.value = withTiming(0, {
        duration: 200,
        easing: Easing.in(Easing.ease),
        // delay: 200,
      });
    }
  }, [visible]);

  const animatedCircleProps = useAnimatedProps(() => {
    const circumference = 2 * Math.PI * 40;
    return {
      strokeDashoffset: circumference * (1 - circleProgress.value),
    };
  });

  const checkmarkStyle = useAnimatedStyle(() => {
    return {
      opacity: checkmarkProgress.value,
      transform: [{ scale: checkmarkProgress.value }],
    };
  });

  return (
    <View style={styles.tickContainer}>
      <Svg height="100" width="100" viewBox="0 0 100 100">
        {/* Background Circle Path */}
        <AnimatedCircle
          cx="50"
          cy="50"
          r="40"
          stroke="green"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 40}
          animatedProps={animatedCircleProps}
          fill="none"
        />

        {/* Animated Checkmark */}
        <AnimatedPath
          d="M30 50 L45 65 L70 40"
          stroke="green"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={checkmarkStyle}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  tickContainer: {
    width: 100,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
});
