import React, { useEffect, useMemo } from "react";
import { TextStyle, View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedProps,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { ReText } from "react-native-redash";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";

import { useTheme, useThemedStyle } from "@/theme";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./progressCircle.styles";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface ProgressCircleProps {
  progress: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
  gradientColors?: string[];
  duration?: number;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  labelStyle?: TextStyle;
}

export const ProgressCircle: React.FC<ProgressCircleProps> = ({
  progress,
  label = "",
  size = 100,
  strokeWidth = 12,
  gradientColors,
  duration = 1500,
  containerStyle,
  textStyle,
  labelStyle,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const gradientsArr = gradientColors ? gradientColors : theme.pallet.gradient;

  const radius = useMemo(() => (size - strokeWidth) / 2, [size, strokeWidth]);
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);

  const animatedProgress = useSharedValue(0);

  useEffect(() => {
    animatedProgress.value = withTiming(progress, { duration });
  }, [progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value / 100),
  }));

  const progressText = useDerivedValue(
    () => `${Math.round(animatedProgress.value)}%`
  );

  return (
    <View style={[styles.circleContainer, containerStyle]}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient
            id="progressGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            {gradientsArr.map((color, index) => (
              <Stop
                key={index}
                offset={`${(index / (gradientsArr.length - 1)) * 100}%`}
                stopColor={color}
              />
            ))}
          </LinearGradient>
        </Defs>

        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.pallet.circleStroke}
          strokeWidth={strokeWidth}
          fill="none"
        />

        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          strokeLinecap="round"
          fill="none"
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
        />
      </Svg>
      <View style={styles.progressWrapper}>
        <ReText style={[styles.progressText, textStyle]} text={progressText} />
      </View>

      {label !== "" && (
        <CustomText style={[styles.label, labelStyle]}>{label}</CustomText>
      )}
    </View>
  );
};
