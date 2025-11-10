import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { View, ViewStyle } from "react-native";
import {
  CustomRulerPicker,
  CustomRulerPickerProps,
} from "../custom-ruler-picker/CustomRulerPicker";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./bottomRulerPicker.styles";

interface BottomRulerPickerProps
  extends Omit<CustomRulerPickerProps, "value" | "onClose"> {
  containerStyle?: ViewStyle;
  pickerValue: number;
}

export const BottomRulerPicker: React.FC<BottomRulerPickerProps> = ({
  label,
  containerStyle,
  unit,
  min,
  max,
  onValueChange,
  pickerValue,
  step,
  fractionDigits,
}) => {
  const [show, setShow] = useState(false);
  const styles = useThemedStyle(styleProvider);
  return (
    <View>
      <SelectContainer
        title={label ?? ""}
        onPress={() => setShow(true)}
        arrowType="right"
        rightLabel={pickerValue?.toString()}
        titleStyle={styles.leftTitle}
        containerStyle={containerStyle}
      />

      <CustomRulerPicker
        open={show}
        // value={pickerValue}
        onClose={() => setShow(false)}
        onValueChange={onValueChange}
        unit={unit}
        min={min}
        max={max}
        step={step}
        label={label}
        fractionDigits={fractionDigits}
      />
    </View>
  );
};
