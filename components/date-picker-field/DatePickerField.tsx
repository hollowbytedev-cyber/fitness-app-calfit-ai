import { useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { ViewStyle } from "react-native";
import { format } from "date-fns";
import {
  CustomDatePicker,
  CustomDatePickerProps,
} from "../custom-date-picker/CustomDatePicker";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./datePickerField.styles";
import { CustomText } from "../custom-text/CustomText";

interface DatePickerFieldProps
  extends Omit<
    CustomDatePickerProps,
    "onDateChange" | "containerStyle" | "onChange" | "show" | "setShow"
  > {
  label?: string;
  onDateChange: (date: Date) => void;
  containerStyle?: ViewStyle;
  selectedDate?: Date;
  disabled?: boolean;
  isPremium?: boolean;
}

export const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  onDateChange,
  containerStyle,
  selectedDate,
  mode = "date",
  disabled,
  isPremium,
}) => {
  const styles = useThemedStyle(styleProvider);
  const [showPicker, setShowPicker] = useState(false);
  const [date, setDate] = useState<Date>(selectedDate ?? new Date());

  const handleOnChange = (newDate: Date) => {
    try {
      setDate(newDate);
      onDateChange(newDate);
      setShowPicker(false);
    } catch (error) {
      setShowPicker(false);
    }
  };

  const formatDisplayValue = () => {
    if (mode === "time") {
      return format(date, "hh:mm a"); // e.g., 10:00 PM
    } else {
      return format(date, "dd MMM, yyyy"); // e.g., 24 Apr, 2025
    }
  };

  return (
    <>
      {label && (
        <CustomText type="medium" style={styles.label}>
          {label}
        </CustomText>
      )}
      <SelectContainer
        title={formatDisplayValue()}
        onPress={() => setShowPicker(true)}
        arrowType="bottom"
        titleStyle={styles.leftTitle}
        containerStyle={containerStyle}
        disabled={disabled}
        isPremium={isPremium}
      />
      <CustomDatePicker
        value={date}
        onChange={handleOnChange}
        show={showPicker}
        setShow={setShowPicker}
        mode={mode}
      />
    </>
  );
};
