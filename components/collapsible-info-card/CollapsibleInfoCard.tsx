import { ss, useTheme, useThemedStyle } from "@/theme";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  ViewStyle,
} from "react-native";
import CollapsibleContainer from "../collapsible-container/CollapsibleContainer";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./collapsibleInfoCard.styles";

type ParagraphProps = {
  bold?: string;
  text: string;
};

type CollapsibleInfoCardProps = {
  title: string;
  paragraphs: ParagraphProps[];
  containerStyle?: ViewStyle;
  isDefaultOpen?: boolean;
};

export const CollapsibleInfoCard: React.FC<CollapsibleInfoCardProps> = ({
  title,
  paragraphs,
  containerStyle,
  isDefaultOpen = false,
}) => {
  const [expanded, setExpanded] = useState(isDefaultOpen);
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  // Chevron rotation
  const rotation = useRef(new Animated.Value(isDefaultOpen ? 1 : 0)).current;

  // Press feedback
  const pressAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(rotation, {
      toValue: expanded ? 1 : 0,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [expanded]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const handlePressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };
  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <CustomView style={[styles.container, containerStyle]}>
      <Animated.View style={{ transform: [{ scale: pressAnim }] }}>
        <Pressable
          style={styles.card}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => setExpanded((prev) => !prev)}
        >
          <CustomText style={{maxWidth: "90%"}} type="subtitle" fontWeight="semibold" numberOfLines={5}>
            {title}
          </CustomText>

          <Animated.View style={{ transform: [{ rotate }] }}>
            <IconButton
              icon="chevron-down"
              size={ss(25)}
              color={theme.pallet.subText}
              pointerEvents="none"
            />
          </Animated.View>
        </Pressable>
      </Animated.View>

      <CollapsibleContainer expanded={expanded}>
        <CustomView style={styles.content}>
          {paragraphs.map(({ bold, text }, index) => (
            <CustomText style={styles.paragraph} key={index}>
              {bold && <CustomText fontWeight="semibold">{bold} </CustomText>}
              {text}
            </CustomText>
          ))}
        </CustomView>
      </CollapsibleContainer>
    </CustomView>
  );
};
