import { useThemedStyle } from "@/theme";
import { BottomSheetBackdrop, BottomSheetModal } from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TextStyle,
  View,
} from "react-native";
import CustomButton from "../custom-button/CustomButton";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./bottomInputPicker.styles";
import SelectContainer from "../select-container/SelectContainer";
import CustomTextInput from "../custom-text-input/CustomTextInput";
import { BottomSheetView, BottomSheetTextInput } from "@gorhom/bottom-sheet";

export interface BottomInputPickerProps {
  onValueChange: (val: string) => void;
  onClose: () => void;
  label?: string;
  unit?: string;
  placeholder?: string;
  containerStyle?: any;
  initialValue?: string;
  keyboardType?: "default" | "numeric";
  rightLabelStyle?: TextStyle;
}

export const BottomInputPicker: React.FC<BottomInputPickerProps> = ({
  onValueChange,
  onClose,
  label,
  unit,
  placeholder = "Enter value",
  containerStyle,
  initialValue = "",
  keyboardType,
  rightLabelStyle,
}) => {
  const styles = useThemedStyle(styleProvider);
  const sheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => [Platform.OS === "ios" ? "45%" : "40%"], []);

  const [displayValue, setDisplayValue] = useState(initialValue);
  const inputRef = useRef<string>(initialValue);

  useEffect(() => {
    inputRef.current = initialValue;
    setDisplayValue(initialValue);
  }, [initialValue]);

  const openSheet = () => {
    inputRef.current = displayValue; // restore last saved value
    sheetRef.current?.present();
  };

  const closeSheet = () => {
    sheetRef.current?.dismiss();
    onClose?.();
  };

  const handleChange = useCallback(
    (index: number) => {
      if (index === -1) onClose?.();
    },
    [onClose]
  );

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

  const handleSave = () => {
    const trimmed = inputRef.current.trim();
    if (trimmed) {
      setDisplayValue(trimmed);
      onValueChange(trimmed);
    }
    closeSheet();
  };

  return (
    <CustomView>
      <SelectContainer
        title={label ?? ""}
        onPress={openSheet}
        arrowType="right"
        rightLabel={
          displayValue ? `${displayValue}${unit ? ` ${unit}` : ""}` : ""
        }
        containerStyle={containerStyle}
        rightLabelStyle={rightLabelStyle}
      />

      <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        onChange={handleChange}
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

          <CustomView style={styles.inputWrapper}>
            <BottomSheetTextInput
              style={styles.textInput}
              placeholder={placeholder}
              defaultValue={inputRef.current}
              onChangeText={(text) => {
                inputRef.current = text;
              }}
              keyboardType={keyboardType}
              // returnKeyType="done"
            />
            {unit ? <CustomText style={styles.unit}>{unit}</CustomText> : null}
          </CustomView>

          <CustomButton
            title="Save"
            onPress={handleSave}
            containerStyle={styles.saveButton}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </CustomView>
  );
};
