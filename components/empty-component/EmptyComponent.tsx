import React from "react";
import { TextStyle, ViewStyle } from "react-native";
import { CustomView } from "../custom-view/CustomView";
import { CustomText } from "../custom-text/CustomText";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./emptyComponent.styles";
import Animated, { FadeInUp } from "react-native-reanimated";

interface EmptyComponentProps {
  title?: string;
  desc?: string;
  containerStyle?: ViewStyle;
  titleTextAlignment?: "left" | "center" | "right";
  descTextAlignment?: "left" | "center" | "right";
  titleStyle?: TextStyle;
  descStyle?: TextStyle;
}

const EmptyComponent: React.FC<EmptyComponentProps> = ({
  title = "No Food History Found!",
  desc = "You have no food added on your list yet",
  containerStyle,
  titleTextAlignment,
  descTextAlignment,
  titleStyle,
  descStyle,
}) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <Animated.View
      entering={FadeInUp.duration(1000).springify()}
      style={[styles.container, containerStyle]}
    >
      <CustomText
        style={[styles.title, titleStyle]}
        textAlignment={titleTextAlignment}
      >
        {title}
      </CustomText>
      <CustomText
        textColor="gray"
        textAlignment={descTextAlignment}
        style={descStyle}
      >
        {desc}
      </CustomText>
    </Animated.View>
  );
};

export default EmptyComponent;
