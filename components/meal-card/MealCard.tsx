// MealCard.tsx
import { ss, useThemedStyle } from "@/theme";
import React from "react";
import { TouchableOpacity } from "react-native";
import { CustomAnimatedView } from "../anumated-view/AnimatedView";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./mealCard.styles";

export interface MealCardProps {
  title: string;
  buttonText?: string;
  onPressAddFood?: () => void;
  children?: React.ReactNode;
  index?: number;
  headerText?: string | number;
}

export const MealCard: React.FC<MealCardProps> = ({
  title,
  buttonText = "Add Food",
  onPressAddFood,
  children,
  index,
  headerText,
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomAnimatedView index={index}>
      <CustomView style={styles.foodCard}>
        <CustomView style={[[styles.row, styles.titleContainer]]}>
          <CustomText fontWeight="semibold">{title}</CustomText>
          {headerText && (
            <CustomText fontWeight="semibold" type="defaultSemiBold">
              {headerText}
            </CustomText>
          )}
          {/* <IconButton icon="more-horizontal" size={ss(18)} /> */}
        </CustomView>
        <CustomView style={styles.childrenContainer}>
          {children}

          {buttonText && (
            <TouchableOpacity
              style={styles.addFoodBtn}
              onPress={onPressAddFood}
            >
              <CustomText type="defaultSemiBold">{buttonText}</CustomText>
            </TouchableOpacity>
          )}
        </CustomView>
      </CustomView>
    </CustomAnimatedView>
  );
};
