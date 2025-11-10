import { useTheme } from "@/theme";
import React from "react";
import { RefreshControl, RefreshControlProps } from "react-native";

interface CustomRefreshControlProps extends RefreshControlProps {}

export const CustomRefreshControl: React.FC<CustomRefreshControlProps> = ({
  ...props
}) => {
  const theme = useTheme();
  return <RefreshControl tintColor={theme.pallet.placeholder} {...props} />;
};
