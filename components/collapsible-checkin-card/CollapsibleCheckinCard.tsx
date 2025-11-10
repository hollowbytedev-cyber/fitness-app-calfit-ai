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
import { styleProvider } from "./CollapsibleCheckinCard.styles";
import { Card } from "../card/Card";
import CollapsibleContainer from "../collapsible-container/CollapsibleContainer";
import { LinearGradient } from "expo-linear-gradient";

type CollapsibleInfoCardProps = {
  title: string;
  containerStyle?: ViewStyle;
  isDefaultOpen?: boolean;
  children: React.ReactElement | React.ReactElement[];
  isCompleted: boolean;
  footerText?: string;
  onPressCross: () => void;
};

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const CollapsibleCheckInCard: React.FC<CollapsibleInfoCardProps> = ({
  title,
  containerStyle,
  isDefaultOpen = false,
  children,
  isCompleted = false,
  footerText,
  onPressCross,
}) => {
  const [expanded, setExpanded] = useState(isDefaultOpen);
  const [visible, setVisible] = useState(true);
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const chevronRotation = useRef(new Animated.Value(expanded ? 1 : 0)).current;
  const crossRotation = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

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

  const crossRotate = crossRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "90deg"],
  });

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

  const handleClose = () => {
    // Rotate cross icon first
    Animated.timing(crossRotation, {
      toValue: 1,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      // Then slide out and fade
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setVisible(false); // Optional: hide card after animation
      });
    });

    onPressCross?.();
  };

  if (!visible) return null;

  return (
    <Animated.View style={[slideOutStyle]}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        colors={
          isCompleted
            ? [theme.pallet.aquaGreen, theme.pallet.aquaGreen]
            : [theme.pallet.yellow, theme.pallet.yellow]
        }
        style={[styles.workoutGradientBorder, containerStyle]}
      >
        <Card
          innerContainerStyle={[
            styles.container,
            !expanded && { paddingBottom: ss(40) },
            isCompleted && styles.completedBottomBorder,
          ]}
        >
          <Pressable
            style={styles.card}
            onPress={() => setExpanded((prev) => !prev)}
          >
            <CustomView row centerContentVertically>
              <IconButton
                icon={
                  isCompleted ? "check-circle-outline" : "information-outline"
                }
                size={ss(22)}
                color={
                  isCompleted ? theme.pallet.aquaGreen : theme.pallet.yellow
                }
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
              {isCompleted && (
                <Animated.View style={{ transform: [{ rotate: crossRotate }] }}>
                  <IconButton
                    icon="x"
                    size={ss(20)}
                    color={theme.pallet.subText}
                    onPress={handleClose}
                  />
                </Animated.View>
              )}
            </View>
          </Pressable>

          <CollapsibleContainer expanded={expanded}>
            <CustomView style={styles.content}>{children}</CustomView>
          </CollapsibleContainer>
          <CustomView style={styles.footer}>
            <CustomText textColor="gray">{footerText}</CustomText>
          </CustomView>
        </Card>
      </LinearGradient>
    </Animated.View>
  );
};
