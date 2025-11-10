import { useTheme } from "@/theme";
import React from "react";
import { StatusBar, StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface CustomSafeAreaViewProps {
  ignoreBottomInsets?: boolean;
  ignoreTopInsets?: boolean;
  style?: StyleProp<ViewStyle>;
  barStyle?: "dark-content" | "default" | "light-content";
}
export const CustomSafeAreaView: React.FC<
  React.PropsWithChildren<CustomSafeAreaViewProps>
> = ({
  children,
  style,
  ignoreBottomInsets,
  ignoreTopInsets,
  barStyle = "dark-content",
}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={barStyle}
      />

      <View
        style={[
          {
            flex: 1,
            paddingTop: ignoreTopInsets ? 0 : insets.top,
            paddingBottom: ignoreBottomInsets ? 0 : insets.bottom,
            backgroundColor: theme.pallet.background,
          },
          style,
        ]}
      >
        {children}
      </View>
    </>
  );
};
