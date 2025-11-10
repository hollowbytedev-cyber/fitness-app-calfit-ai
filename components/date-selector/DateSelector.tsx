import { ss, useThemedStyle } from "@/theme";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { CustomDatePicker } from "../custom-date-picker/CustomDatePicker";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./dateSelector.styles";
import { format, isToday } from "date-fns";
import { extractDateKey, formatUTCDate } from "@/utils/dateUtils";

type Props = {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  bgColor?: string;
  buttonBgColor?: string;
  borderColor?: string;
  textColor?: string;
  minimumDate?: Date;
  maximumDate?: Date;
};
export const DateSelector: React.FC<Props> = ({
  selectedDate,
  onDateChange,
  bgColor = "#FFFFFF",
  buttonBgColor = "#FFFFFF",
  borderColor = "#f0f0f0",
  textColor = "#000000",
  minimumDate,
  maximumDate,
}) => {
  console.log("selectedDate00000000", selectedDate);
  const [showPicker, setShowPicker] = useState(false);
  const styles = useThemedStyle(styleProvider);

  const handlePrevious = () => {
    console.log("Previous button pressed");
    const prevDate = new Date(selectedDate);
    prevDate.setDate(prevDate.getDate() - 1);
    console.log("New date:", prevDate);
    console.log("Minimum date:", minimumDate);
    if (!minimumDate || prevDate >= minimumDate) {
      onDateChange(prevDate);
    } else {
      console.log("Date change prevented - below minimum date");
    }
  };

  const handleNext = () => {
    console.log("Next button pressed");
    const nextDate = new Date(selectedDate);
    nextDate.setDate(nextDate.getDate() + 1);
    console.log("New date:", nextDate);
    console.log("Maximum date:", maximumDate);
    if (!maximumDate || nextDate <= maximumDate) {
      onDateChange(nextDate);
    } else {
      console.log("Date change prevented - above maximum date");
    }
  };

  const formatDate = (date: Date) => {
    if (
      extractDateKey(new Date().toISOString()) ===
      extractDateKey(date.toISOString())
    ) {
      return "Today";
    } else {
      return formatUTCDate(date, "dd MMM"); // e.g., "12 Jun"
    }
  };

  return (
    <>
      <View style={[styles.dateSelector, { backgroundColor: bgColor }]}>
        <TouchableOpacity
          style={[
            styles.dateNavButton,
            {
              backgroundColor: buttonBgColor,
              // borderColor
            },
          ]}
          onPress={handlePrevious}
        >
          <IconButton
            icon="chevron-left"
            size={ss(18)}
            color={textColor}
            pointerEvents="none"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowPicker(true)}
        >
          <Text style={[styles.dateButtonText, { color: textColor }]}>
            {formatDate(selectedDate)}
          </Text>
          <IconButton
            icon="chevron-down"
            size={ss(13)}
            color={textColor}
            style={styles.dateIcon}
            pointerEvents="none"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.dateNavButton,
            {
              backgroundColor: buttonBgColor,
              // borderColor
            },
          ]}
          onPress={handleNext}
        >
          <IconButton
            icon="chevron-right"
            size={ss(18)}
            color={textColor}
            pointerEvents="none"
          />
        </TouchableOpacity>
      </View>

      <CustomDatePicker
        show={showPicker}
        setShow={setShowPicker}
        value={selectedDate}
        onChange={onDateChange}
        minimumDate={minimumDate}
        maximumDate={maximumDate}
      />
    </>
  );
};
