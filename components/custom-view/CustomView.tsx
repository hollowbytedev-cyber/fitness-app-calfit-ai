import { useThemedStyle } from "@/theme";
import React, { forwardRef, PropsWithChildren, useMemo } from "react";
import { View, ViewProps, ViewStyle } from "react-native";
import { styleProvider } from "./customView.styles";

interface CustomViewProps extends ViewProps {
  flex?: boolean;
  row?: boolean;
  fill?: boolean;
  centerContentVertically?: boolean;
  centerContentHorizontaly?: boolean;
  spaceBetween?: boolean;
}

export const CustomView = forwardRef<View, PropsWithChildren<CustomViewProps>>(
  (
    {
      children,
      flex,
      row,
      fill,
      style,
      centerContentVertically,
      centerContentHorizontaly,
      spaceBetween,
      ...props
    },
    viewRef
  ) => {
    const styles = useThemedStyle(styleProvider);

    const dynamicStyle = useMemo(() => {
      const baseStyles: ViewStyle = {};

      if (flex) baseStyles.flex = 1;
      if (fill) baseStyles.width = "100%";
      if (row) baseStyles.flexDirection = "row"; // <- This is the fix

      const isRow = !!row;

      const horKey = isRow ? "justifyContent" : "alignItems";
      const verKey = isRow ? "alignItems" : "justifyContent";

      if (centerContentHorizontaly) baseStyles[horKey] = "center";
      if (centerContentVertically) baseStyles[verKey] = "center";
      if (spaceBetween) baseStyles["justifyContent"] = "space-between";

      return baseStyles;
    }, [flex, row, fill, centerContentVertically, centerContentHorizontaly]);

    return (
      <View ref={viewRef} {...props} style={[dynamicStyle, style]}>
        {children}
      </View>
    );
  }
);

CustomView.displayName = "CustomView";
