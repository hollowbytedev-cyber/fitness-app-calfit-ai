import { ss, useTheme, useThemedStyle } from "@/theme";
import React, { memo, useEffect, useRef } from "react";
import {
  Animated,
  ImageSourcePropType,
  Pressable,
  ViewStyle,
} from "react-native";
import { Image } from "expo-image"; // ✅ expo-image
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import ScrollableText from "../scrollable-text/ScrollableText";
import { styleProvider } from "./exerciseCard.styles";

interface ExerciseCardProps {
  title: string;
  subtitle?: string;
  image: ImageSourcePropType; // ✅ replaced FastImageProps["source"]
  style?: ViewStyle;
  showRightIcon?: boolean;
  exerciseInfoArr: string[];
  onPress?: () => void;
  expanded?: boolean;
}

const ExerciseCard = memo(
  ({
    title,
    showRightIcon,
    image,
    style,
    exerciseInfoArr = [],
    onPress,
    expanded,
    subtitle,
  }: ExerciseCardProps) => {
    const theme = useTheme();
    const styles = useThemedStyle(styleProvider);

    const rotation = useRef(new Animated.Value(expanded ? 1 : 0)).current;

    useEffect(() => {
      Animated.timing(rotation, {
        toValue: expanded ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }, [expanded]);

    const rotate = rotation.interpolate({
      inputRange: [0, 1],
      outputRange: ["0deg", "180deg"],
    });

    return (
      <CustomView style={[styles.card, style]}>
        <CustomView row centerContentVertically style={{ flex: 1 }}>
          <Pressable onPress={onPress}>
            <Image
              source={image}
              style={styles.image}
              contentFit="cover" // ✅ expo-image equivalent of resizeMode
            />
          </Pressable>
          <CustomView style={styles.details}>
            <ScrollableText
              fontWeight="semibold"
              type="secondaryDefault"
              title={title}
            />
            {subtitle && (
              <CustomText type="small" textColor="gray" style={styles.subtitle}>
                {subtitle}
              </CustomText>
            )}
            <Pressable onPress={onPress}>
              <CustomView row style={styles.timeContainer}>
                {(exerciseInfoArr ?? []).map((text, index) => (
                  <CustomView key={index} style={styles.infoContainer}>
                    <CustomText
                      textColor="gray"
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      type="small"
                    >
                      {text}
                    </CustomText>
                  </CustomView>
                ))}
              </CustomView>
            </Pressable>
          </CustomView>
        </CustomView>
        {showRightIcon && (
          <Pressable onPress={onPress}>
            <Animated.View style={{ transform: [{ rotate }] }}>
              <IconButton
                icon="chevron-down"
                size={ss(25)}
                color={theme.pallet.subText}
                pointerEvents="none"
              />
            </Animated.View>
          </Pressable>
        )}
      </CustomView>
    );
  }
);

export default ExerciseCard;
