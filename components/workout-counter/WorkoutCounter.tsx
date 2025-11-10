import { ss, useThemedStyle } from "@/theme";
import { useTheme } from "@react-navigation/native"; // or your custom theme hook
import React, { forwardRef, useState } from "react";
import { TextStyle, ViewStyle, TextInput } from "react-native";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./workoutCounter.styles";

interface WorkoutCounterProps {
  count: number;
  min?: number;
  max?: number;
  onChange: (newCount: number) => void;
  containerStyle?: ViewStyle;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  unit?: string;
  label?: string;
  isSmallUnit?: boolean;
  allowTextInput?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const WorkoutCounter = forwardRef<TextInput, WorkoutCounterProps>(
  (
    {
      count,
      min = 0,
      max = Infinity,
      onChange,
      containerStyle,
      buttonStyle,
      textStyle,
      unit = "Workout",
      label,
      isSmallUnit,
      allowTextInput = false,
      onFocus,
      onBlur,
    },
    ref
  ) => {
    const { colors } = useTheme();
    const styles = useThemedStyle(styleProvider);
    const [inputValue, setInputValue] = useState(count.toString());
    const [isEditing, setIsEditing] = useState(false);

    const handleMinus = () => {
      if (count > min) {
        const newCount = count - 1;
        onChange(newCount);
        setInputValue(newCount.toString());
      }
    };

    const handlePlus = () => {
      if (count < max) {
        const newCount = count + 1;
        onChange(newCount);
        setInputValue(newCount.toString());
      }
    };

    const handleInputChange = (text: string) => {
      setInputValue(text);
    };

    const handleInputBlur = () => {
      onBlur?.();
      setIsEditing(false);
      const numericValue = parseFloat(inputValue);

      if (!isNaN(numericValue)) {
        let validatedValue = numericValue;

        if (numericValue < min) {
          validatedValue = min;
        } else if (numericValue > max) {
          validatedValue = max;
        }

        onChange(validatedValue);
        setInputValue(validatedValue.toString());
      } else {
        // If input is invalid, revert to current count
        setInputValue(count.toString());
      }
    };

    const handleTextPress = () => {
      if (allowTextInput) {
        setIsEditing(true);
      }
    };

    return (
      <CustomView style={containerStyle}>
        {label && (
          <CustomText type="medium" style={styles.label}>
            {label}
          </CustomText>
        )}
        <CustomView style={[styles.counterContainer]}>
          <IconButton icon={"minus"} onPress={handleMinus} size={ss(20)} />

          {allowTextInput && isEditing ? (
            <TextInput
              style={[styles.counterText, styles.input, textStyle]}
              value={inputValue}
              onChangeText={handleInputChange}
              onBlur={handleInputBlur}
              keyboardType="numeric"
              autoFocus={true}
              ref={ref}
              onFocus={onFocus}
              blurOnSubmit
            />
          ) : (
            <CustomText
              style={[styles.counterText, textStyle]}
              onPress={handleTextPress}
            >
              {count}{" "}
              {isSmallUnit ? (
                <CustomText type="medium" textColor="gray">
                  {unit}
                </CustomText>
              ) : (
                unit
              )}
            </CustomText>
          )}

          <IconButton icon={"plus"} onPress={handlePlus} size={ss(20)} />
        </CustomView>
      </CustomView>
    );
  }
);
