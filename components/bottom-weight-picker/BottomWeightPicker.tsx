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
import { Platform, TextStyle, View, ViewStyle } from "react-native";
import CustomButton from "../custom-button/CustomButton";
import { CustomText } from "../custom-text/CustomText";
import { CustomView } from "../custom-view/CustomView";
import { styleProvider } from "./bottomWeightPicker.styles";
import SelectContainer from "../select-container/SelectContainer";
import { kgToLbs } from "@/constants/stringUtils";

export interface BottomWeightPickerProps {
  onValueChange: (val: string) => void; // always in pounds
  onClose: () => void;
  label?: string;
  containerStyle?: ViewStyle;
  initialValue?: number; // in pounds
  unit?: "imperial" | "metric"; // default to imperial
  rightLabelStyle?: TextStyle;
  disabled?: boolean;
}

function generateWeightOptions(min: number, max: number, unit: string) {
  const options = [];
  for (let i = min; i <= max; i++) {
    options.push({
      label: `${i} ${unit}`,
      value: i,
    });
  }
  return options;
}

const lbValues = generateWeightOptions(50, 500, "lb");
const kgValues = generateWeightOptions(25, 250, "kg");

export const BottomWeightPicker: React.FC<BottomWeightPickerProps> = ({
  onValueChange,
  onClose,
  label,
  containerStyle,
  initialValue,
  unit = "imperial", // changed default to imperial
  rightLabelStyle,
  disabled,
}) => {
  const styles = useThemedStyle(styleProvider);
  const sheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => [Platform.OS === "ios" ? "45%" : "30%"], []);
  const isMetric = unit === "metric";

  // Convert initial value (in lbs) to the appropriate unit
  const getInitialDisplayValue = () => {
    if (!initialValue) return isMetric ? kgValues[0].value : lbValues[0].value;
    return initialValue;
  };

  const [displayValue, setDisplayValue] = useState(getInitialDisplayValue());

  useEffect(() => {
    setDisplayValue(getInitialDisplayValue());
  }, [initialValue, unit]);

  const openSheet = () => {
    sheetRef.current?.present();
  };

  const closeSheet = () => {
    sheetRef.current?.dismiss();
    onClose();
  };

  const handleChange = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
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

  const PickerContent = () => {
    const [selectedValue, setSelectedValue] = useState(displayValue);

    const handleSave = () => {
      setDisplayValue(selectedValue);
      onValueChange(selectedValue.toString());
      closeSheet();
    };

    return (
      <View style={styles.container}>
        <CustomText
          type="secondaryDefault"
          textAlignment="center"
          style={styles.label}
        >
          {label ?? "Select Weight"}
        </CustomText>

        <CustomView style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedValue}
            onValueChange={setSelectedValue}
          >
            {(isMetric ? kgValues : lbValues).map(({ label, value }) => (
              <Picker.Item key={value} label={label} value={value} />
            ))}
          </Picker>
        </CustomView>

        <CustomButton
          title="Save"
          onPress={handleSave}
          containerStyle={styles.saveButton}
        />
      </View>
    );
  };

  const formattedValue = displayValue
    ? isMetric
      ? `${displayValue} kg`
      : `${displayValue} lb`
    : "Select";

  return (
    <CustomView>
      <SelectContainer
        title={label ?? ""}
        onPress={openSheet}
        arrowType="right"
        rightLabel={formattedValue}
        containerStyle={containerStyle}
        rightLabelStyle={rightLabelStyle}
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
      >
        <PickerContent />
      </BottomSheetModal>
    </CustomView>
  );
};
