// FoodItem.tsx
import { useThemedStyle } from "@/theme";
import React from "react";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./foodItem.styles";
import { Pressable, Touchable, TouchableOpacity } from "react-native";

interface FoodItemProps {
  name: string;
  description: string;
  calories: string;
  onPress?: () => void;
}

export const FoodItem: React.FC<FoodItemProps> = ({
  name,
  calories,
  description,
  onPress,
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <CustomView style={styles.row}>
        <CustomView style={styles.textContainer}>
          <CustomText
            fontWeight="semibold"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {name}
          </CustomText>
          <CustomText
            type="medium"
            textColor="gray"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {description}
          </CustomText>
        </CustomView>
        {/* Calories */}
        <CustomText type="medium">{calories}</CustomText>
      </CustomView>
    </Pressable>
  );
};
