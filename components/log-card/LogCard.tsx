import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated"; // 👈 import animations

import { Card } from "@/components/card/Card";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./logCard.styles";

interface LogCardProps {
  icon: React.ReactNode;
  title: string;
  onPress?: () => void;
  rightText?: string | number;
  iconContainer?: ViewStyle;
  index?: number;
}

export const LogCard: React.FC<LogCardProps> = ({
  icon,
  title,
  onPress,
  rightText,
  iconContainer,
  index = 0,
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).duration(500)}
    >
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <Card removeShadow innerContainerStyle={styles.cardContainer}>
          <CustomView style={styles.row}>
            <CustomView row centerContentVertically>
              <CustomView style={[styles.iconContainer, iconContainer]}>
                {icon}
              </CustomView>
              <CustomText type="secondaryDefault" style={styles.title}>
                {title}
              </CustomText>
            </CustomView>
            <CustomText fontWeight="semibold">{rightText}</CustomText>
          </CustomView>
        </Card>
      </TouchableOpacity>
    </Animated.View>
  );
};
