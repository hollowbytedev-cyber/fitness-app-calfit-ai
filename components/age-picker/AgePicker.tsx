import { useThemedStyle } from "@/theme";
import React, { useState, useEffect } from "react";
import { ViewStyle } from "react-native";
import { CustomDatePicker } from "../custom-date-picker/CustomDatePicker";
import SelectContainer from "../select-container/SelectContainer";
import { styleProvider } from "./agePicker.style";

type AgePickerProps = {
  label: string;
  setSelected: (age: number) => void;
  containerStyle?: ViewStyle;
  initialValue?: number; // Age in years (e.g., 26)
};

export const AgePicker: React.FC<AgePickerProps> = ({
  label,
  setSelected,
  containerStyle,
  initialValue,
}) => {
  const styles = useThemedStyle(styleProvider);
  const [showPicker, setShowPicker] = useState(false);
  const [birthDate, setBirthDate] = useState<Date>(new Date());
  const [age, setAge] = useState<number>(0);

  // Calculate birth date from age
  const getBirthDateFromAge = (ageYears: number): Date => {
    const today = new Date();
    const birthYear = today.getFullYear() - ageYears;
    return new Date(birthYear, today.getMonth(), today.getDate());
  };

  // Calculate age from birth date
  const calculateAge = (dob: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  };

  // Initialize with initialValue if provided
  useEffect(() => {
    if (initialValue !== undefined) {
      const initialBirthDate = getBirthDateFromAge(initialValue);
      setBirthDate(initialBirthDate);
      setAge(initialValue);
      setSelected(initialValue);
    } else {
      const calculatedAge = calculateAge(birthDate);
      setAge(calculatedAge);
      setSelected(calculatedAge);
    }
  }, [initialValue]);

  const handleOnChange = (date: Date) => {
    try {
      setBirthDate(date);
      const newAge = calculateAge(date);
      setAge(newAge);
      setSelected(newAge);
      setShowPicker(false);
    } catch (error) {
      setShowPicker(false);
    }
  };

  return (
    <>
      <SelectContainer
        title={label}
        onPress={() => setShowPicker(true)}
        arrowType="right"
        rightLabel={age.toString()}
        titleStyle={styles.leftTitle}
        containerStyle={containerStyle}
      />
      <CustomDatePicker
        value={birthDate}
        onChange={handleOnChange}
        show={showPicker}
        setShow={setShowPicker}
        maximumDate={new Date()} // Can't select future dates
      />
    </>
  );
};
