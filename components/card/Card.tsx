import { useThemedStyle } from "@/theme";
import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./card.styles";

interface CardProps {
  children?: React.ReactNode;
  innerContainerStyle?: StyleProp<ViewStyle>;
  removeShadow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  innerContainerStyle,
  removeShadow = false,
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView
      style={[
        styles.container,
        !removeShadow && styles.shadowContainer,
        innerContainerStyle,
      ]}
    >
      {children}
    </CustomView>
  );
};
