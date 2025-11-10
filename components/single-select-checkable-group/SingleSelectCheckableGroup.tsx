import React from "react";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import { CustomCheckBox } from "../custom-checkbox/CustomCheckbox";
import { BaseRadioGroup } from "../base-radio-group/BaseRadioGroup";

interface SingleSelectCheckboxGroupProps {
  data: AnswerOption[];
  selection?: string;
  onSelectionChange?: (item: AnswerOption, index: number) => void;
  numberOfColumns?: number;
  disabled?: boolean;
}

export const SingleSelectCheckboxGroup: React.FC<
  SingleSelectCheckboxGroupProps
> = ({ data, selection, onSelectionChange, numberOfColumns, disabled }) => {
  return (
    <BaseRadioGroup
      data={data}
      selection={selection}
      onSelectionChange={onSelectionChange}
      numberOfColumns={numberOfColumns}
      renderItem={({ item, checked, onItemSelectionChange }) => (
        <CustomCheckBox
          disabled={disabled}
          title={item.title}
          isChecked={checked}
          onChange={onItemSelectionChange}
        />
      )}
    />
  );
};
