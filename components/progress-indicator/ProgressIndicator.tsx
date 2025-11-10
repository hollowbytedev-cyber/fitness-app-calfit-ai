import React from "react";
import { ActivityIndicator, ActivityIndicatorProps } from "react-native";

export interface ProgressIndicatorProps extends ActivityIndicatorProps {}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  size = "large",
  color = "#FFD119",
  ...props
}) => {
  return (
    <ActivityIndicator
      size={size ?? "large"}
      color={color ?? "green"}
      {...props}
    />
  );
};
