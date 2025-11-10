import React from "react";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import { CustomCheckBox } from "../custom-checkbox/CustomCheckbox";
import {
  BaseMultiSelectGroup,
  BaseMultiSelectGroupProps,
} from "../base-multi-select-group/BaseMultiSelectGroup";

interface MultiSelectCheckboxGroupProps
  extends Omit<BaseMultiSelectGroupProps, "renderItem"> {}

export const MultiSelectCheckboxGroup: React.FC<
  MultiSelectCheckboxGroupProps
> = ({ data, ...restProps }) => {
  const renderItem = (
    option: AnswerOption,
    isSelected: boolean,
    onPress: () => void
  ) => {
    return (
      <CustomCheckBox
        title={option.title}
        isChecked={isSelected} // ✅ use correct prop
        onChange={onPress} // <- THIS IS THE FIX

        // onPress={() => {}} // ✅ still dummy because handled by parent
      />
    );
  };

  return (
    <BaseMultiSelectGroup data={data} renderItem={renderItem} {...restProps} />
  );
};
