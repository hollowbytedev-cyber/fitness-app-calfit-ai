import React from "react";
import { CustomView } from "../custom-view/CustomView";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./mealSelectableCard.styles";
import IconButton from "../icon-button/IconButton";
import { CustomText } from "../custom-text/CustomText";
import { TouchableOpacity } from "react-native";

interface MealSelectableCardProps {
  title: string;
  description: string;
  isSelected: boolean;
  onPress: (x?: any) => void;
}

export const MealSelectableCard: React.FC<MealSelectableCardProps> = ({
  title,
  description,
  isSelected,
  onPress,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <IconButton
        iconLibrary={isSelected ? "AntDesign" : "Feather"}
        icon={isSelected ? "checkcircle" : "circle"}
        size={isSelected ? ss(22) : ss(22)}
        color={isSelected ? theme.pallet.primaryBtn : theme.pallet.gray}
        onPress={onPress}
      />
      <CustomView>
        <CustomText
          fontWeight="semibold"
          style={[styles.title, isSelected && styles.strikeThrough]}
        >
          {title}
        </CustomText>
      </CustomView>
      <CustomView style={styles.textContainer}>
        <CustomText
          type="medium"
          style={[styles.description, isSelected && styles.strikeThrough]}
        >
          {description}
        </CustomText>
      </CustomView>
    </TouchableOpacity>
  );
};

export default MealSelectableCard;
