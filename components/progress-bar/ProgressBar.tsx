import React from "react";
import { View, ViewStyle } from "react-native";
import { CustomView } from "../custom-view/CustomView";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./progressbar.styles";

interface ProgressBarProps {
  totalSteps: number;
  currentStep: number;
  containerStyle?: ViewStyle;
}

const ProgressBar = ({
  totalSteps,
  currentStep,
  containerStyle,
}: ProgressBarProps) => {
  const styles = useThemedStyle(styleProvider);

  return (
    <CustomView style={[styles.container, containerStyle]}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.stepsBase,
            index <= currentStep ? styles.stepActive : styles.stepInactive,
          ]}
        />
      ))}
    </CustomView>
  );
};

export default ProgressBar;
