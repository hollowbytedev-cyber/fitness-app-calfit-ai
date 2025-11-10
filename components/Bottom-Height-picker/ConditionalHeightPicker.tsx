import React from 'react';
import { Platform, ViewStyle } from 'react-native';
import { BottomHeightPicker } from './BottomHeightPicker';
import { SafeHeightPicker } from './SafeHeightPicker';
import { BottomHeightPickerProps } from './BottomHeightPicker';

// Conditional height picker that uses SafeHeightPicker on iPad to avoid crashes
export const ConditionalHeightPicker: React.FC<BottomHeightPickerProps> = (props) => {
  // Use safe picker on iPad to avoid UIPickerView hitTest crashes
  const isIPad = Platform.OS === 'ios' && Platform.isPad;
  
  if (isIPad) {
    return <SafeHeightPicker {...props} />;
  }
  
  return <BottomHeightPicker {...props} />;
};

