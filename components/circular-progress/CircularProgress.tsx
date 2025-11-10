import { useTheme, useThemedStyle } from "@/theme";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, Text, TextStyle, View } from "react-native";
import Svg, { G, Path } from "react-native-svg";
import { styleProvider } from "./circularProgress.styles";
import { CustomText } from "../custom-text/CustomText";
import { formatNumber } from "@/constants/stringUtils";

export interface ArcColor {
  fg?: string;
  bg?: string;
}

export interface CircularProgressProps {
  valueLeft?: number;
  totalValue?: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
  arcCount?: number;
  arcColor?: string;
  bgArcColor?: string;
  gapAngle?: number;
  arcColors?: ArcColor[];
  titleStyle?: TextStyle;
  labelStyle?: TextStyle;
  isShowTitle?: boolean;
  isShowLabel?: boolean;
  value?: number | string;
}

const polarToCartesian = (
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number
) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
};

const describeArc = (
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number
) => {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M",
    start.x,
    start.y,
    "A",
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ].join(" ");
};

export const CircularProgress: React.FC<CircularProgressProps> = ({
  valueLeft = 0,
  totalValue = 0,
  value = 0,
  label = "Calorie left",
  size = 140,
  strokeWidth = 14,
  arcCount = 3,
  arcColor,
  bgArcColor,
  gapAngle = 18,
  arcColors = [],
  titleStyle,
  labelStyle,
  isShowTitle = true,
  isShowLabel = true,
}) => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;

  const startOffset = 342;
  const arcSweep = (360 - gapAngle * arcCount) / arcCount;

  const arcs = Array.from({ length: arcCount }).map((_, i) => {
    const startAngle = startOffset + i * (arcSweep + gapAngle);
    const endAngle = startAngle + arcSweep;
    return { start: startAngle % 360, end: endAngle % 360 };
  });

  //   const filledRatio = Math.max(0, Math.min(1, valueLeft / totalValue));
  //   const targetFilledSegments = filledRatio * arcCount;

  const targetFilledSegments = useMemo(() => {
    const ratio = totalValue > 0 ? valueLeft / totalValue : 0;
    return Math.max(0, Math.min(1, ratio)) * arcCount;
  }, [valueLeft, totalValue, arcCount]);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const [animatedSegments, setAnimatedSegments] = useState(0);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: targetFilledSegments,
      duration: 1000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [targetFilledSegments]);

  useEffect(() => {
    const id = animatedValue.addListener(({ value }) => {
      setAnimatedSegments(value);
    });
    return () => animatedValue.removeListener(id);
  }, []);

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          {arcs.map((arc, index) => {
            const dBg = describeArc(center, center, radius, arc.start, arc.end);
            const filledInThisArc =
              Math.min(1, Math.max(0, animatedSegments - index)) * arcSweep;

            const dFg =
              filledInThisArc > 0
                ? describeArc(
                    center,
                    center,
                    radius,
                    arc.start,
                    arc.start + filledInThisArc
                  )
                : null;

            const arcFgColor = arcColors[index]?.fg || arcColor;
            const arcBgColor = arcColors[index]?.bg || bgArcColor;

            return (
              <React.Fragment key={`arc-${index}`}>
                <Path
                  d={dBg}
                  stroke={arcBgColor}
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                />
                {dFg && (
                  <Path
                    d={dFg}
                    stroke={arcFgColor}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeLinecap="round"
                  />
                )}
              </React.Fragment>
            );
          })}
        </G>
      </Svg>
      <View style={styles.label}>
        {isShowTitle && (
          <CustomText
            fontWeight="semibold"
            type="title"
            style={[styles.title, titleStyle]}
          >
            {formatNumber(value)}
          </CustomText>
        )}
        {isShowLabel && (
          <CustomText textColor="gray" style={labelStyle}>
            {label}
          </CustomText>
        )}
      </View>
    </View>
  );
};
