import React from "react";
import { Platform } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

export type CustomDatePickerProps = {
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  mode?: "date" | "time" | "datetime";
  show: boolean;
  setShow: (val: boolean) => void;
};

export const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  value,
  onChange,
  minimumDate,
  maximumDate,
  mode = "date",
  show = false,
  setShow,
}) => {
  const handleConfirm = (selectedDate: Date) => {
    setShow(false);
    onChange(selectedDate);
  };

  const handleCancel = () => {
    setShow(false);
  };

  return (
    <DateTimePickerModal
    
      isVisible={show}
      mode={mode}
      date={value}
      onConfirm={handleConfirm}
      onCancel={handleCancel}
      minimumDate={minimumDate}
      maximumDate={maximumDate}
      display={Platform.OS === "ios" ? "inline" : "default"}
      // isDarkModeEnabled={false}
    />
  );
};
