import { ss, useTheme, useThemedStyle } from "@/theme";
import React, { Children, useEffect, useRef, useState } from "react";
import { StyleSheet, LayoutChangeEvent } from "react-native";

import {
  Animated,
  Easing,
  Pressable,
  ViewStyle,
  View,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";
// import CollapsibleContainer from "../collapsible-container/CollapsibleContainer";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./CollapsibleSupplementCard.styles";
import { Card } from "../card/Card";
import CollapsibleContainer from "../collapsible-container/CollapsibleContainer";
import { LinearGradient } from "expo-linear-gradient";

type CollapsibleInfoCardProps = {
  title: string;
  containerStyle?: ViewStyle;
  isDefaultOpen?: boolean;
  children: React.ReactElement | React.ReactElement[];
};

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const CollapsibleSupplementCard: React.FC<CollapsibleInfoCardProps> = ({
  title,
  containerStyle,
  isDefaultOpen = false,
  children,
}) => {
  const [expanded, setExpanded] = useState(isDefaultOpen);
  const [visible, setVisible] = useState(true);
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const chevronRotation = useRef(new Animated.Value(expanded ? 1 : 0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const pressAnim = useRef(new Animated.Value(1)).current;

  // Chevron rotation effect
  useEffect(() => {
    Animated.timing(chevronRotation, {
      toValue: expanded ? 1 : 0,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [expanded]);

  const chevronRotate = chevronRotation.interpolate({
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

  const slideOutStyle = {
    transform: [
      {
        translateX: slideAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 300], // slide out right
        }),
      },
    ],
    opacity: slideAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0],
    }),
  };

  if (!visible) return null;

  return (
    <Animated.View style={[slideOutStyle]}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        colors={[theme.pallet.aquaGreen, theme.pallet.aquaGreen]}
        style={[styles.workoutGradientBorder, containerStyle]}
      >
        <Card
          innerContainerStyle={[
            styles.container,
            // !expanded && { paddingBottom: ss(40) },
            styles.completedBottomBorder,
          ]}
        >
          <Animated.View style={{ transform: [{ scale: pressAnim }] }}>
            <Pressable
              style={styles.card}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              onPress={() => setExpanded((prev) => !prev)}
            >
              <CustomView row centerContentVertically>
                <IconButton
                  icon={"check-circle-outline"}
                  size={ss(22)}
                  color={theme.pallet.aquaGreen}
                  pointerEvents="none"
                  iconLibrary="MaterialCommunityIcons"
                />
                <CustomText
                  type="secondaryDefault"
                  fontWeight="semibold"
                  style={styles.title}
                >
                  {title}
                </CustomText>
              </CustomView>

              <View
                style={{ flexDirection: "row", alignItems: "center", gap: ss(8) }}
              >
                <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
                  <IconButton
                    icon="chevron-down"
                    size={ss(25)}
                    color={theme.pallet.subText}
                    pointerEvents="none"
                  />
                </Animated.View>
              </View>
            </Pressable>
          </Animated.View>

          <CollapsibleContainer expanded={expanded}>
            <CustomView style={styles.content}>{children}</CustomView>
          </CollapsibleContainer>
        </Card>
      </LinearGradient>
    </Animated.View>
  );
};
