import { useThemedStyle } from "@/theme";
import React from "react";
import { ImageProps, View } from "react-native";
import { BaseRadioGroup } from "../base-radio-group/BaseRadioGroup";
import GradientSelectItem from "../gradient-select-item/GradientSelectItem";
import { styleProvider } from "./singleSelectQuestion.styles";
import { CustomScrollView } from "../custom-scroll-view/CustomScrollView";
export interface AnswerOption {
  key: string;
  title: string;
  subtitle?: string;
  rightText?: string;
  numberOfColumns?: number;
  imageDirection?: "left" | "right";
  isBigImage?: boolean;
  imageUrl?: ImageProps["source"];
}

export interface SingleSelectQuestionProps {
  onSelectionChange?: (item: AnswerOption) => void;
  selection?: string;
  data: AnswerOption[];
}

export const SingleSelectQuestion: React.FC<SingleSelectQuestionProps> = (
  props
) => {
  const styles = useThemedStyle(styleProvider);
  return (
    <CustomScrollView>
      <BaseRadioGroup
        {...props}
        // keyExtractor={(item) => item.key}
        renderItem={({ item, checked, onItemSelectionChange }) => (
          <GradientSelectItem
            label={item.title}
            subtitle={item?.subtitle}
            isSelected={checked}
            onPress={onItemSelectionChange}
            containerStyle={styles.container}
            imageUrl={item?.imageUrl}
            rightText={item?.rightText}
            imageDirection={item?.imageDirection}
            isBigImage={item?.isBigImage}
          />
        )}
      />
    </CustomScrollView>
  );
};
