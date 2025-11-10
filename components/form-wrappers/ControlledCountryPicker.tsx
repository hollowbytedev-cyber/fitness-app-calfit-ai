import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import CountryPickerComponent, {
  CountryPickerProps,
} from "../country-picker/CountryPicker";

interface ControlledCountryPickerProps extends Omit<CountryPickerProps,"onCountrySelect"> {
  name: string;
}

const ControlledCountryPicker: React.FC<ControlledCountryPickerProps> = ({
  name,
  ...restProps
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <CountryPickerComponent
          {...restProps}
          initialCountryCode={value}
          onCountrySelect={(country) => {
            onChange(country);
          }}
          error={error?.message}
        />
      )}
    />
  );
};

export default ControlledCountryPicker;
