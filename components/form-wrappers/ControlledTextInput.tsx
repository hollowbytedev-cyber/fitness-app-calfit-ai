import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import CustomTextInput, {
  CustomTextInputProps,
} from "../custom-text-input/CustomTextInput";

interface ControlledTextInputProps extends CustomTextInputProps {
  name: string;
  isOnChangeString?: boolean;
}

const ControlledTextInput: React.FC<ControlledTextInputProps> = ({
  name,
  type = "text",
  keyboardType = "default",
  autoCapitalize = "sentences",
  isOnChangeString = false,
  ...restProps
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <CustomTextInput
          value={value}
          onChangeText={(text) => {
            console.log(
              "check------>",
              keyboardType === "numeric",
              text === "",
              Number(text)
            );
            if (isOnChangeString) {
              onChange(text);
            } else {
              keyboardType === "numeric"
                ? onChange(text === "" ? undefined : Number(text))
                : onChange(text);
            }
          }}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          type={type}
          error={error?.message}
          {...restProps}
        />
      )}
    />
  );
};

export default ControlledTextInput;
