// ControlledMultiSelectCheckboxGroup.tsx

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import { MultiSelectCheckboxGroup } from "../multi-select-checkbox-group/MultiSelectCheckboxGroup";
// import { MultiSelectCheckboxGroup } from "./MultiSelectCheckboxGroup";

interface ControlledMultiSelectCheckboxGroupProps {
  name: string;
  data: AnswerOption[];
  numberOfColumns?: number;
  ItemSeparatorComponent?: React.ReactElement;
}

export const ControlledMultiSelectCheckboxGroup: React.FC<
  ControlledMultiSelectCheckboxGroupProps
> = ({ name, data, ...restProps }) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={[]} // or handle it in useForm
      render={({ field: { value = [], onChange } }) => (
        <MultiSelectCheckboxGroup
          data={data}
          selectedOptions={value}
          onSelectionChange={(selected: AnswerOption[]) => {
            console.log("selected", selected);
            onChange(selected.map((item) => item.key));
          }}
          {...restProps}
        />
      )}
    />
  );
};
