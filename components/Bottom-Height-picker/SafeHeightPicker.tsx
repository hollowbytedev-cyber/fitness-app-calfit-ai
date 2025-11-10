import React, { useState, useCallback, useMemo } from 'react';
import { Platform, View, ViewStyle, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { CustomText } from '../custom-text/CustomText';
import { CustomView } from '../custom-view/CustomView';
import { BottomHeightPickerProps } from './BottomHeightPicker';

// Simplified height picker that avoids the UIPickerView hitTest crash
export const SafeHeightPicker: React.FC<BottomHeightPickerProps> = ({
  onValueChange,
  onClose,
  label,
  unit = "metric",
  containerStyle,
  initialValue,
}) => {
  const [selectedValue, setSelectedValue] = useState(() => {
    if (initialValue) {
      const inches = parseFloat(initialValue);
      if (!isNaN(inches)) {
        return unit === "metric" ? Math.round(inches * 2.54) : inches;
      }
    }
    return unit === "metric" ? 170 : 65;
  });

  const options = useMemo(() => {
    if (unit === "metric") {
      const cmOptions = [];
      for (let i = 50; i <= 250; i++) {
        cmOptions.push({ label: `${i} cm`, value: i });
      }
      return cmOptions;
    } else {
      const inchOptions = [];
      for (let i = 24; i <= 96; i++) {
        const feet = Math.floor(i / 12);
        const inches = i % 12;
        inchOptions.push({ 
          label: `${feet}'${inches}"`, 
          value: i 
        });
      }
      return inchOptions;
    }
  }, [unit]);

  const handleValueChange = useCallback((value: number) => {
    try {
      setSelectedValue(value);
      
      const valueInInches = unit === "metric" 
        ? +(value / 2.54).toFixed(1)
        : value;

      if (!isNaN(valueInInches) && valueInInches > 0) {
        onValueChange(valueInInches.toString());
      }
    } catch (error) {
      console.error('Error in SafeHeightPicker:', error);
    }
  }, [unit, onValueChange]);

  const displayValue = useMemo(() => {
    if (unit === "metric") {
      return `${selectedValue} cm`;
    } else {
      const feet = Math.floor(selectedValue / 12);
      const inches = selectedValue % 12;
      return `${feet}'${inches}"`;
    }
  }, [selectedValue, unit]);

  return (
    <CustomView style={containerStyle}>
      <CustomText type="secondaryDefault" style={{ marginBottom: 10 }}>
        {label ?? "Select Height"}
      </CustomText>
      
      <View style={{ 
        backgroundColor: '#f5f5f5', 
        borderRadius: 8,
        marginBottom: 10,
        minHeight: Platform.OS === 'ios' ? 120 : 50
      }}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={handleValueChange}
          style={{ 
            height: Platform.OS === 'ios' ? 120 : 50,
            backgroundColor: 'transparent'
          }}
          itemStyle={{ 
            fontSize: 16,
            height: Platform.OS === 'ios' ? 40 : 50
          }}
        >
          {options.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      </View>
      
      <CustomText type="secondaryDefault" textAlignment="center">
        Selected: {displayValue}
      </CustomText>
    </CustomView>
  );
};

