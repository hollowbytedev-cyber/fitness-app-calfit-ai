import { ss, useTheme, useThemedStyle } from "@/theme";
import React, { PropsWithChildren, useCallback, useRef, useState } from "react";
import { Animated, Easing, I18nManager, View, ViewStyle } from "react-native";
import { RectButton, Swipeable } from "react-native-gesture-handler";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./customSwipeableItem.styles";
import IconButton from "../icon-button/IconButton";

interface CustomSwipeableItemProps {
  onPressDelete?: () => void;
  children: React.ReactNode;
  deleteIconSize?: number;
  isShowIcon?: boolean;
  containerStyle?: ViewStyle;
}

export const CustomSwipeableItem: React.FC<
  PropsWithChildren<CustomSwipeableItemProps>
> = ({
  children,
  onPressDelete,
  deleteIconSize = 22,
  isShowIcon,
  containerStyle,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const swipeableRowRef = useRef<Swipeable>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const [isDeleting, setIsDeleting] = useState(false);

  const close = useCallback(() => {
    swipeableRowRef.current?.close();
  }, []);

  const handleDelete = useCallback(() => {
    setIsDeleting(true);

    // Animate the item out
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -500, // Adjust this value based on your needs
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      close();
      onPressDelete?.();
      setIsDeleting(false);
    });
  }, [close, onPressDelete, fadeAnim, slideAnim]);

  const renderRightAction = (
    text: string,
    x: number,
    progress: Animated.AnimatedInterpolation<number>
  ) => {
    const trans = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [x, 0],
    });

    return (
      <Animated.View
        style={{
          flex: 1,
          height: "90%",
          transform: [{ translateX: trans }],
        }}
      >
        <RectButton
          style={[styles.rightAction, containerStyle]}
          onPress={handleDelete}
        >
          {isShowIcon && (
            <IconButton
              icon="trash-2"
              size={ss(deleteIconSize)}
              color={theme.pallet.white}
            />
          )}
          <CustomText
            style={styles.actionText}
            fontWeight="semibold"
            type="defaultSemiBold"
          >
            {text}
          </CustomText>
        </RectButton>
      </Animated.View>
    );
  };

  const renderRightActions = (
    progress: Animated.AnimatedInterpolation<number>,
    _dragAnimatedValue: Animated.AnimatedInterpolation<number>
  ) => (
    <View
      style={{
        width: 100,
        flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
      }}
    >
      {renderRightAction("Delete", 100, progress)}
    </View>
  );

  if (isDeleting) {
    return (
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateX: slideAnim }],
        }}
      >
        {children}
      </Animated.View>
    );
  }

  return (
    <Swipeable
      ref={swipeableRowRef}
      friction={2}
      enableTrackpadTwoFingerGesture
      leftThreshold={30}
      rightThreshold={40}
      renderRightActions={renderRightActions}
      onSwipeableOpen={(direction) => {
        console.log(`Opening swipeable from the ${direction}`);
      }}
      onSwipeableClose={(direction) => {
        console.log(`Closing swipeable to the ${direction}`);
      }}
      childrenContainerStyle={styles.container}
    >
      {children}
    </Swipeable>
  );
};
