import React, { PropsWithChildren, useMemo } from "react";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";

import { useTheme, useThemedStyle } from "@/theme";
import {
  CustomSafeAreaView,
  CustomSafeAreaViewProps,
} from "../custom-safe-area-view/CustomSafeAreaView";
import { InputSeparator } from "../input-separator/InputSeparator";
import { CustomRefreshControl } from "../custom-refresh-control/CustomRefreshControl";
import { styleProvider } from "./screen.styles";

interface ScreenProps extends Pick<CustomSafeAreaViewProps, "barStyle"> {
  containerStyle?: StyleProp<ViewStyle>;
  type?: "view" | "scrollview" | "safeareaview";
  contentContainerStyle?: StyleProp<ViewStyle>;
  ignoreBottomInsets?: boolean;
  ignoreTopInsets?: boolean;
  homeTab?: boolean;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  screenWithDefaultHorizontalPadding?: boolean;
}

export const Screen: React.FC<PropsWithChildren<ScreenProps>> = ({
  children,
  containerStyle,
  type = "safeareaview",
  contentContainerStyle,
  ignoreBottomInsets,
  ignoreTopInsets,
  homeTab = false,
  onRefresh,
  isRefreshing,
  barStyle,
  screenWithDefaultHorizontalPadding,
}) => {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();

  const refreshControl = useMemo(() => {
    return onRefresh ? (
      <CustomRefreshControl refreshing={!!isRefreshing} onRefresh={onRefresh} />
    ) : undefined;
  }, [onRefresh, isRefreshing]);

  const BottomPadding = useMemo(() => {
    return homeTab ? (
      <InputSeparator space={theme.size.homeTabBarHeight} />
    ) : null;
  }, [homeTab, theme.size.homeTabBarHeight]);

  const baseStyle = [styles.container, containerStyle];

  if (type === "scrollview") {
    return (
      <ScrollView
        contentContainerStyle={contentContainerStyle}
        style={baseStyle}
        refreshControl={refreshControl}
      >
        {children}
        {BottomPadding}
      </ScrollView>
    );
  }

  if (type === "view") {
    return (
      <View style={baseStyle}>
        {children}
        {BottomPadding}
      </View>
    );
  }

  return (
    <CustomSafeAreaView
      ignoreBottomInsets={ignoreBottomInsets}
      ignoreTopInsets={ignoreTopInsets}
      style={[
        baseStyle,
        screenWithDefaultHorizontalPadding ? styles.screenSpacing : undefined,
      ]}
      barStyle={barStyle}
    >
      {children}
      {BottomPadding}
    </CustomSafeAreaView>
  );
};
