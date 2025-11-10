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
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./CollapsibleWeightin.styles";
import { Card } from "../card/Card";
import CollapsibleContainer from "../collapsible-container/CollapsibleContainer";
import { LinearGradient } from "expo-linear-gradient";
import { SVG } from "@/assets/svg/RootSVG";

type CollapsibleInfoCardProps = {
  title: string;
  isDefaultOpen?: boolean;
  children: React.ReactElement | React.ReactElement[];
  footerText?: string;
};

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const CollapsibleWeightin: React.FC<CollapsibleInfoCardProps> = ({
  title,
  isDefaultOpen = false,
  children,
  footerText,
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

  if (!visible) return null;

  return (
    <Animated.View style={[slideOutStyle]}>
      <Card
        innerContainerStyle={[
          styles.container,
          !expanded && { paddingBottom: ss(40) },
        ]}
      >
        <Pressable
          style={styles.card}
          onPress={() => setExpanded((prev) => !prev)}
        >
          <CustomView row centerContentVertically>
            <SVG.QuickWightIn height={ss(22)} width={ss(22)} />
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

        <CollapsibleContainer expanded={expanded}>
          <CustomView style={styles.content}>{children}</CustomView>
        </CollapsibleContainer>
        <CustomView style={styles.footer}>
          <CustomText textColor="gray">{footerText}</CustomText>
        </CustomView>
      </Card>
    </Animated.View>
  );
};
