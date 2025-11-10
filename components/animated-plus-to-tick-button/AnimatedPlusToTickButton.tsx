import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  runOnJS,
} from "react-native-reanimated";
import IconButton from "../icon-button/IconButton";
import { useTheme } from "@/theme";

const AnimatedIcon = Animated.createAnimatedComponent(IconButton);

interface PlusToTickButtonProps {
  onPress?: () => void;
}

export const PlusToTickButton = ({ onPress }: PlusToTickButtonProps) => {
  const theme = useTheme();
  const [showTick, setShowTick] = useState(false);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePress = async () => {
    onPress?.();
    setShowTick(true);

    // Animate scale up then down
    scale.value = withSequence(
      withTiming(1.5, { duration: 550 }),
      withTiming(1, { duration: 550 }, () => {
        runOnJS(setShowTick)(false); // revert back to plus icon
      })
    );
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <AnimatedIcon
        iconLibrary={"MaterialIcons"}
        icon={showTick ? "check-circle" : "add"}
        size={24}
        color={showTick ? "green" : theme.pallet.primaryBtn}
        style={animatedStyle}
        pointerEvents="none"
      />
    </TouchableOpacity>
  );
};
