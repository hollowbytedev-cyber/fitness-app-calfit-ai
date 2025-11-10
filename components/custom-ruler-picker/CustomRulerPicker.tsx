import { ss, useTheme, useThemedStyle } from "@/theme";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { View } from "react-native";
import { RulerPicker } from "react-native-ruler-picker";
import CustomButton from "../custom-button/CustomButton";
import { CustomText } from "../custom-text/CustomText";
import { styleProvider } from "./customRulerPicker.styles";
import { CustomView } from "../custom-view/CustomView";

export interface CustomRulerPickerProps {
  open: boolean;
  value?: number;
  onValueChange: (val: string) => void;
  onClose: () => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  label?: string;
  fractionDigits?: number;
}

export const CustomRulerPicker: React.FC<CustomRulerPickerProps> = ({
  open,
  value,
  onValueChange,
  onClose,
  min = 0,
  max = 200,
  step = 5,
  unit = "lbs",
  label,
  fractionDigits = 1,
}) => {
  const styles = useThemedStyle(styleProvider);
  const sheetRef = useRef<BottomSheetModal>(null);
  const theme = useTheme();
  const snapPoints = useMemo(() => ["45%"], []);

  const handleChange = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.dismiss();
    }
  }, [open]);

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
    <BottomSheetModal
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose
      onChange={handleChange}
      enableDynamicSizing={false}
      backdropComponent={renderBackdrop}
      activeOffsetY={[-10, 10]} // Adjust these values as needed
      // simultaneousHandlers={sheetRef} // Allow simultaneous gestures
    >
      <View style={styles.container}>
        <CustomText type="subtitle" textAlignment="center" style={styles.label}>
          {label}
        </CustomText>

        <RulerPicker
          min={min}
          max={max}
          step={step}
          unit={unit}
          initialValue={value}
          onValueChangeEnd={onValueChange}
          fractionDigits={fractionDigits}
          height={ss(200)}
          longStepColor={theme.pallet.black}
          unitTextStyle={styles.rulerText}
          valueTextStyle={styles.rulerText}
          indicatorColor={theme.pallet.primaryBtn}
        />

        <CustomButton
          title="save"
          onPress={onClose}
          containerStyle={styles.saveButton}
        />
      </View>
    </BottomSheetModal>
  );
};
