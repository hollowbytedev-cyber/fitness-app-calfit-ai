import { useThemedStyle } from "@/theme";
import { BottomSheetBackdrop, BottomSheetModal } from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import { Picker } from "@react-native-picker/picker";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Platform, View, ViewStyle, Alert } from "react-native";
import CustomButton from "../custom-button/CustomButton";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./bottomHeightPicker.styles";
import SelectContainer from "../select-container/SelectContainer";
import { HeightPickerErrorBoundary } from "./HeightPickerErrorBoundary";

export interface BottomHeightPickerProps {
  onValueChange: (val: string) => void; // always in inches
  onClose?: () => void;
  label?: string;
  unit?: "imperial" | "metric";
  containerStyle?: ViewStyle;
  initialValue?: string;
  disabled?: boolean;
}

// Memoized option generation to prevent memory issues
const generateUnitOptions = (min: number, max: number, unit: string) => {
  const options = [];
  for (let i = min; i <= max; i++) {
    options.push({
      label: `${i} ${unit}`,
      value: i,
    });
  }
  return options;
};

// Use useMemo to prevent recreation on every render
const useHeightOptions = () => {
  return useMemo(() => ({
    feetValues: generateUnitOptions(1, 8, "ft"),
    inchValues: generateUnitOptions(0, 11, "in"),
    cmValues: generateUnitOptions(50, 250, "cm"),
  }), []);
};

export const BottomHeightPicker: React.FC<BottomHeightPickerProps> = ({
  onValueChange,
  onClose,
  label,
  unit = "metric",
  containerStyle,
  initialValue,
  disabled
}) => {
  const styles = useThemedStyle(styleProvider);
  const sheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => [Platform.OS === "ios" ? "50%" : "30%"], []);
  const isMetric = unit === "metric";
  const heightOptions = useHeightOptions();

  const [show, setShow] = useState(false);
  const [displayValue, setDisplayValue] = useState("Select");

  // Now global states (moved from PickerContent)
  const [selectedCm, setSelectedCm] = useState(170);
  const [selectedFeet, setSelectedFeet] = useState(5);
  const [selectedInches, setSelectedInches] = useState(7);

  useEffect(() => {
    if (initialValue) {
      try {
        const inches = parseFloat(initialValue);
        
        if (isNaN(inches)) {
          console.warn('Invalid initial value for height picker:', initialValue);
          return;
        }

        if (isMetric) {
          // Convert inches to cm for metric display
          const cm = Math.round(inches * 2.54);
          setSelectedCm(Math.max(50, Math.min(250, cm))); // Clamp values
          setDisplayValue(`${cm} cm`);
        } else {
          // Convert inches to feet and inches for imperial display
          const feet = Math.floor(inches / 12);
          const remainingInches = Math.round(inches % 12);
          setSelectedFeet(Math.max(1, Math.min(8, feet))); // Clamp values
          setSelectedInches(Math.max(0, Math.min(11, remainingInches))); // Clamp values
          setDisplayValue(`${feet} ft ${remainingInches} in`);
        }
      } catch (error) {
        console.error('Error processing initial value:', error);
      }
    }
  }, [initialValue, isMetric]);

  useEffect(() => {
    if (show) sheetRef.current?.present();
    else sheetRef.current?.dismiss();
  }, [show]);

  const handleChange = useCallback(
    (index: number) => {
      if (index === -1) {
        setShow(false);
        onClose?.();
      }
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

  const handleSave = useCallback(() => {
    try {
      const valueInInches = isMetric
        ? +(selectedCm / 2.54).toFixed(1)
        : selectedFeet * 12 + selectedInches;

      // Validate the calculated value
      if (isNaN(valueInInches) || valueInInches <= 0) {
        Alert.alert('Invalid Value', 'Please select a valid height.');
        return;
      }

      onValueChange(valueInInches.toString());

      const newDisplayValue = isMetric
        ? `${selectedCm} cm`
        : `${selectedFeet} ft ${selectedInches} in`;

      setDisplayValue(newDisplayValue);
      setShow(false);
      onClose?.();
    } catch (error) {
      console.error('Error saving height value:', error);
      Alert.alert('Error', 'Failed to save height. Please try again.');
    }
  }, [isMetric, selectedCm, selectedFeet, selectedInches, onValueChange, onClose]);

  const PickerContent = useCallback(() => {
    const handleCmChange = useCallback((value: number) => {
      if (value >= 50 && value <= 250) {
        setSelectedCm(value);
      }
    }, []);

    const handleFeetChange = useCallback((value: number) => {
      if (value >= 1 && value <= 8) {
        setSelectedFeet(value);
      }
    }, []);

    const handleInchesChange = useCallback((value: number) => {
      if (value >= 0 && value <= 11) {
        setSelectedInches(value);
      }
    }, []);

    return (
      <View style={styles.container}>
        <CustomText
          type="secondaryDefault"
          textAlignment="center"
          style={styles.label}
        >
          {label ?? "Select Height"}
        </CustomText>

        <CustomView row style={styles.mainContainer}>
          {isMetric ? (
            <CustomView style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedCm}
                onValueChange={handleCmChange}
                style={{ height: Platform.OS === 'ios' ? 200 : 50 }}
              >
                {heightOptions.cmValues.map(({ label, value }) => (
                  <Picker.Item key={value} label={label} value={value} />
                ))}
              </Picker>
            </CustomView>
          ) : (
            <>
              <CustomView style={styles.subContainer}>
                <Picker
                  selectedValue={selectedFeet}
                  onValueChange={handleFeetChange}
                  style={{ height: Platform.OS === 'ios' ? 200 : 50 }}
                >
                  {heightOptions.feetValues.map(({ label, value }) => (
                    <Picker.Item key={value} label={label} value={value} />
                  ))}
                </Picker>
              </CustomView>
              <CustomView style={styles.subContainer}>
                <Picker
                  selectedValue={selectedInches}
                  onValueChange={handleInchesChange}
                  style={{ height: Platform.OS === 'ios' ? 200 : 50 }}
                >
                  {heightOptions.inchValues.map(({ label, value }) => (
                    <Picker.Item key={value} label={label} value={value} />
                  ))}
                </Picker>
              </CustomView>
            </>
          )}
        </CustomView>

        <CustomButton
          title="Save"
          onPress={handleSave}
          containerStyle={styles.saveButton}
        />
      </View>
    );
  }, [isMetric, selectedCm, selectedFeet, selectedInches, heightOptions, label, styles, handleSave]);

  return (
    <HeightPickerErrorBoundary>
      <CustomView>
        <SelectContainer
          title={label ?? ""}
          onPress={() => setShow(true)}
          arrowType="right"
          rightLabel={displayValue}
          containerStyle={containerStyle}
          titleStyle={styles.title}
          disabled={disabled}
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
          android_keyboardInputMode="adjustResize"
          keyboardBehavior="interactive"
          keyboardBlurBehavior="restore"
        >
          <PickerContent />
        </BottomSheetModal>
      </CustomView>
    </HeightPickerErrorBoundary>
  );
};
