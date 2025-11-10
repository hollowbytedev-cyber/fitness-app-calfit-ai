import { useThemedStyle } from "@/theme";
import React from "react";
import {
  BaseMultiSelectGroup,
  BaseMultiSelectGroupProps,
} from "../base-multi-select-group/BaseMultiSelectGroup";
import { CustomScrollView } from "../custom-scroll-view/CustomScrollView";
import GradientSelectItem from "../gradient-select-item/GradientSelectItem";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import { styleProvider } from "./multiSelectionQuestion.styles";
import { TextStyle } from "react-native";

export interface MultiSelectQuestionProps
  extends Omit<
    BaseMultiSelectGroupProps,
    "renderItem" | "ItemSeparatorComponent" | "containerStyle"
  > {
  onSelectionChange?: (selection: AnswerOption[]) => void;
  selectedOptions?: string[];
  data: AnswerOption[];
  titleStyle?: TextStyle;
}

export const MultiSelectQuestion: React.FC<MultiSelectQuestionProps> = (
  props
) => {
  const styles = useThemedStyle(styleProvider);
  console.log(props.data);
  return (
    <CustomScrollView>
      <BaseMultiSelectGroup
        {...props}
        renderItem={(item, isChecked, onItemSelectionChange) => (
          <GradientSelectItem
            label={item.title}
            subtitle={item?.subtitle}
            isSelected={isChecked}
            imageUrl={item?.imageUrl}
            onPress={onItemSelectionChange}
            containerStyle={styles.container}
            titleStyle={props?.titleStyle}
          />
        )}
      />
    </CustomScrollView>
  );
};
