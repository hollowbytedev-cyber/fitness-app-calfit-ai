import { useThemedStyle } from "@/theme";
import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { styleProvider } from "./customProgressBar.styles";
import { CustomView } from "../custom-view/CustomView";

interface CustomProgressBarProps {
  /**
   * The current progress value
   */
  currentProgress: number;
  /**
   * The total progress value (default: 1)
   */
  totalProgress?: number;
  /**
   * Height of the progress bar in pixels (default: 8)
   */
  height?: number;
  /**
   * Background color of the bar (default: "#e0e0e0")
   */
  backgroundColor?: string;
  /**
   * Color of the progress indicator (default: "#4CAF50")
   */
  progressColor?: string;
  /**
   * Border radius for rounded corners (default: 4)
   */
  borderRadius?: number;
  /**
   * Animation duration in milliseconds (default: 500)
   */
  duration?: number;
  /**
   * Whether to show a text indicator of progress (default: false)
   */
  showTextIndicator?: boolean;
  /**
   * Custom text style for the progress indicator
   */
  textStyle?: StyleSheet.NamedStyles<any>;
}

export const CustomProgressBar: React.FC<CustomProgressBarProps> = ({
  currentProgress = 0,
  totalProgress = 1,
  height = 8,
  backgroundColor,
  progressColor = "#4CAF50",
  borderRadius = 16,
  duration = 500,
  showTextIndicator = false,
  textStyle,
}) => {
  const styles = useThemedStyle(styleProvider);

  // Calculate normalized progress (0 to 1)
  const normalizedProgress =
    totalProgress > 0
      ? Math.min(1, Math.max(0, currentProgress / totalProgress))
      : 0;

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(`${normalizedProgress * 100}%`, {
        duration,
        easing: Easing.out(Easing.ease),
      }),
    };
  });

  return (
    <CustomView style={styles.outerContainer}>
      <CustomView
        style={[
          styles.container,
          {
            height,
            // backgroundColor,
            borderRadius,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.progress,
            animatedStyle,
            {
              height: "100%",
              backgroundColor: progressColor,
              borderRadius,
            },
          ]}
        />
      </CustomView>

      {showTextIndicator && (
        <CustomView style={[styles.textContainer, textStyle]}>
          {`${Math.round(currentProgress)}/${totalProgress}`}
        </CustomView>
      )}
    </CustomView>
  );
};
