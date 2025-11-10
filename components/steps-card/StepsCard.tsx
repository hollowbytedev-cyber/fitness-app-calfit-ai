import { ss, useThemedStyle } from "@/theme";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetTextInput,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Platform, TouchableOpacity } from "react-native";
import CustomButton from "../custom-button/CustomButton";
import { CustomProgressBar } from "../custom-progress-bar-/CustomProgressBar";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import IconButton from "../icon-button/IconButton";
import { styleProvider } from "./stepsCard.styles";
import ErrorText from "../error-text/ErrorText";

interface StepCardProps {
  leftValue: string | number;
  leftLabel: string;
  rightValue?: number | string;
  progressValue: number;
  containerStyle?: object;
  icon: React.ReactElement;
  progressColor?: string;
  totalProgress: number;
  isShoWEdit?: boolean;
  initialValue?: string;
  onClose?: () => void;
  onValueChange?: ({
    value,
    minutes,
  }: {
    value: number;
    minutes: number;
  }) => void;
  unit?: string;
  label?: string;
  placeholder?: string;
  isLoading?: boolean;
  minValue?: number; // NEW PROP
  maxValue?: number; // NEW PROP
}

const StepCard: React.FC<StepCardProps> = ({
  leftValue,
  leftLabel,
  rightValue,
  progressValue,
  containerStyle,
  icon,
  progressColor,
  totalProgress,
  isShoWEdit,
  initialValue = "",
  onClose,
  onValueChange,
  unit,
  label,
  placeholder,
  isLoading = false,
  minValue,
  maxValue,
}) => {
  const styles = useThemedStyle(styleProvider);
  const sheetRef = useRef<BottomSheetModal>(null);
  const inputRef = useRef<string>(initialValue);
  const inputRefMinutes = useRef<string>(""); // NEW

  const [displayValue, setDisplayValue] = useState(initialValue);
  const [minutesValue, setMinutesValue] = useState(""); // NEW

  const [error, setError] = useState<string>("");

  const snapPoints = useMemo(() => [Platform.OS === "ios" ? "32%" : "40%"], []);

  const openSheet = () => {
    setError(""); // reset error when opening
    sheetRef.current?.present();
  };

  const closeSheet = () => {
    sheetRef.current?.dismiss();
    onClose?.();
  };

  const handleSheetChange = useCallback(
    (index: number) => {
      if (index === -1) onClose?.();
    },
    [onClose]
  );

  const handleSave = () => {
    const trimmed = inputRef.current.trim();
    const trimmedMinutes = inputRefMinutes.current.trim();

    if (!trimmed && !trimmedMinutes) {
      setError("Value is required");
      return;
    }

    const numericValue = Number(trimmed);
    const numericMinutes = Number(trimmedMinutes || 0);

    if (isNaN(numericValue) || isNaN(numericMinutes)) {
      setError("Please enter a valid number");
      return;
    }

    // Min/max validation
    if (minValue !== undefined && numericValue < minValue) {
      setError(`Value should be at least ${minValue}`);
      return;
    }
    if (maxValue !== undefined && numericValue > maxValue) {
      setError(`Value should not exceed ${maxValue}`);
      return;
    }

    setDisplayValue(trimmed);
    setMinutesValue(trimmedMinutes);

    onValueChange?.({ value: numericValue, minutes: numericMinutes });
    closeSheet();
    inputRef.current = "";
    inputRefMinutes.current = "";
  };

  const renderBackdrop = useCallback(
    (props: BottomSheetDefaultBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <>
      <CustomView style={[styles.card, containerStyle]}>
        <CustomView row centerContentVertically>
          {icon}
          <CustomView style={styles.leftInfo}>
            <CustomView row spaceBetween>
              <CustomText type="defaultSemiBold">{leftValue}</CustomText>

              {isShoWEdit && (
                <TouchableOpacity style={styles.editIcon} onPress={openSheet}>
                  <IconButton
                    icon="edit-2"
                    size={ss(12)}
                    pointerEvents="none"
                  />
                </TouchableOpacity>
              )}
            </CustomView>

            <CustomView row style={styles.row}>
              <CustomText textColor="gray" type="medium">
                {leftLabel}
              </CustomText>
              <CustomText>{rightValue} Goal</CustomText>
            </CustomView>

            <CustomProgressBar
              currentProgress={progressValue}
              totalProgress={totalProgress}
              height={ss(6)}
              progressColor={progressColor}
            />
          </CustomView>
        </CustomView>
      </CustomView>

      <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        onChange={handleSheetChange}
        enableDynamicSizing={false}
        backdropComponent={renderBackdrop}
        activeOffsetY={[-10, 10]}
      >
        <BottomSheetView style={styles.container}>
          <CustomText
            type="secondaryDefault"
            textAlignment="center"
            style={styles.label}
          >
            {label ?? "Enter Value"}
          </CustomText>

          <CustomView row spaceBetween style={styles.customSleepFieldContainer}>
            <CustomView style={styles.inputContainer}>
              <CustomView style={styles.inputWrapper}>
                <BottomSheetTextInput
                  style={styles.textInput}
                  placeholder={placeholder}
                  defaultValue={inputRef.current}
                  onChangeText={(text) => {
                    inputRef.current = text;
                    if (error) setError(""); // clear error when typing
                  }}
                  keyboardType="number-pad"
                  autoFocus
                />
                {unit && <CustomText style={styles.unit}>{unit}</CustomText>}
              </CustomView>
              {error ? <ErrorText error={error} /> : null}
            </CustomView>

            <CustomView style={styles.inputContainer}>
              <CustomView style={styles.inputWrapper}>
                <BottomSheetTextInput
                  style={styles.textInput}
                  placeholder="Minutes"
                  defaultValue={inputRef.current}
                  onChangeText={(text) => {
                    inputRefMinutes.current = text;
                    if (error) setError("");
                  }}
                  keyboardType="number-pad"
                />
                {/* {unit && <CustomText style={styles.unit}>{unit}</CustomText>} */}
              </CustomView>
              {error ? <ErrorText error={error} /> : null}
            </CustomView>
          </CustomView>

          {/* Error message */}

          <CustomButton
            title="Save"
            onPress={handleSave}
            containerStyle={styles.saveButton}
            isLoading={isLoading}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
};

export default StepCard;
