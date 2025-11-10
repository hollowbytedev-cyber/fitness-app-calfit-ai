import { removeElement } from "@/utils/arrayUtils";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import React from "react";

export interface BaseMultiSelectGroupItemProps {
  selectedKeys: string[];
  currentOption: AnswerOption;
  onSelectionChange: (keys: string[]) => void;
  renderItem: (
    option: AnswerOption,
    isChecked: boolean,
    onItemSelectionChange: (checked: boolean) => void
  ) => React.ReactElement;
}

export const BaseMultiSelectGroupItem: React.FC<
  BaseMultiSelectGroupItemProps
> = ({ selectedKeys, currentOption, onSelectionChange, renderItem }) => {
  const isOptionChecked = selectedKeys?.some(
    (key) => key === currentOption.key
  );

  const onChange = (isChecked: boolean) => {
    if (isOptionChecked === isChecked) {
      return;
    }

    const updatedSelection = isChecked
      ? [...selectedKeys, currentOption.key]
      : removeElement(selectedKeys, currentOption.key);
    onSelectionChange(updatedSelection);
  };

  return renderItem(currentOption, isOptionChecked, onChange);
};
