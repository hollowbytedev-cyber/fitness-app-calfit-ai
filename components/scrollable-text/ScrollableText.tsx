import React from "react";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { CustomText, ThemedTextProps } from "../custom-text/CustomText";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./scrollableText.styles";

interface ScrollableTextProps extends ThemedTextProps {
  title: string;
  numberOfLines?: number;
}

const ScrollableText: React.FC<ScrollableTextProps> = ({
  title,
  numberOfLines = 1,
  ...restProps
}) => {
  const isSingleLine = numberOfLines === 1;
  const styles = useThemedStyle(styleProvider);

  if (isSingleLine) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <CustomText numberOfLines={1} {...restProps}>
          {title}
        </CustomText>
      </ScrollView>
    );
  }

  return <CustomText numberOfLines={numberOfLines}>{title}</CustomText>;
};

const styles = StyleSheet.create({});

export default ScrollableText;
