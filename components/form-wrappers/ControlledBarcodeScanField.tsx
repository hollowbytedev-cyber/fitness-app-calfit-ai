import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
  BarcodeScanField,
  BarcodeScanFieldProps,
} from "../barcode-scan-field/BarcodeScanField";

interface ControlledBarcodeScanFieldProps
  extends Omit<BarcodeScanFieldProps, "value" | "onChange"> {
  name: string;
}

const ControlledBarcodeScanField: React.FC<ControlledBarcodeScanFieldProps> = ({
  name,
  ...restProps
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <BarcodeScanField
          {...restProps}
          value={value}
          onChange={(value) => {
            onChange(value);
          }}
          error={error?.message}
        />
      )}
    />
  );
};

export default ControlledBarcodeScanField;
