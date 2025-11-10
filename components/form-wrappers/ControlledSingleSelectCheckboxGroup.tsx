import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { AnswerOption } from "../single-select-question/SingleSelectQuestion";
import { SingleSelectCheckboxGroup } from "../single-select-checkable-group/SingleSelectCheckableGroup";

interface ControlledSingleSelectCheckboxGroupProps {
  name: string;
  data: AnswerOption[];
  numberOfColumns?: number;
  disabled?: boolean;
}

export const ControlledSingleSelectCheckboxGroup: React.FC<
  ControlledSingleSelectCheckboxGroupProps
> = ({ name, data, numberOfColumns, disabled }) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      defaultValue="" // default single selection
      render={({ field: { value, onChange } }) => (
        <SingleSelectCheckboxGroup
          data={data}
          selection={value}
          onSelectionChange={(item) => onChange(item.key)}
          numberOfColumns={numberOfColumns}
          disabled={disabled}
        />
      )}
    />
  );
};
