import { ss, useThemedStyle } from "@/theme";
import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import { CustomText } from "../custom-text/CustomText";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./addCard.styles";
import { usePreventDoubleClick } from "@/hooks/usePreventDoubleClick";

interface AddCardProps {
  title: string;
  containerStyle?: ViewStyle;
  onPress?: () => void;
}
const AddCard = ({ title, containerStyle, onPress }: AddCardProps) => {
  const styles = useThemedStyle(styleProvider);

  const { handler } = usePreventDoubleClick(onPress);

  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      onPress={handler}
    >
      <CustomText type="secondaryDefault">{title}</CustomText>
      <IconButton icon="plus" size={ss(20)} style={styles.icon} onPress={handler}  />
    </TouchableOpacity>
  );
};

export default AddCard;
