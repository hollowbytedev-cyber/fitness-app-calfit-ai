import React, {
  forwardRef,
  PropsWithChildren,
  useEffect,
  useState,
} from "react";
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from "react-native-keyboard-aware-scroll-view";
import { CustomRefreshControl } from "../custom-refresh-control/CustomRefreshControl";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./customKeyboardAwareScrollView.styles";
import { Keyboard, Platform } from "react-native";

interface CustomKeyboardAwareScrollViewProps
  extends Omit<KeyboardAwareScrollViewProps, "refreshControl"> {
  refreshing?: boolean;
  onRefresh?: () => void;
  isShowTabBar?: boolean;
  bottomTabHeight?: number; // Add this new prop
}

export const CustomKeyboardAwareScrollView = forwardRef<
  KeyboardAwareScrollView,
  PropsWithChildren<CustomKeyboardAwareScrollViewProps>
>(
  (
    {
      children,
      enableOnAndroid = true,
      automaticallyAdjustContentInsets = false,
      showsVerticalScrollIndicator = false,
      refreshing,
      onRefresh,
      isShowTabBar = true,
      bottomTabHeight = 60, // Default height for bottom tab
      contentContainerStyle,
      ...props
    },
    ref
  ) => {
    const styles = useThemedStyle(styleProvider);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener(
        Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
        (e) => {
          setIsKeyboardVisible(true);
          setKeyboardHeight(e.endCoordinates.height);
        }
      );

      const keyboardDidHideListener = Keyboard.addListener(
        Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
        () => {
          setIsKeyboardVisible(false);
          setKeyboardHeight(0);
        }
      );

      return () => {
        keyboardDidShowListener.remove();
        keyboardDidHideListener.remove();
      };
    }, []);

    const refreshControl = onRefresh ? (
      <CustomRefreshControl refreshing={!!refreshing} onRefresh={onRefresh} />
    ) : undefined;

    // Calculate extra padding when keyboard is visible and tab bar is shown
    const extraBottomPadding =
      isKeyboardVisible && isShowTabBar ? bottomTabHeight : 0;

    return (
      <KeyboardAwareScrollView
        ref={ref}
        contentContainerStyle={[
          styles.container,
          { paddingBottom: extraBottomPadding },
          contentContainerStyle,
        ]}
        enableOnAndroid={enableOnAndroid}
        automaticallyAdjustContentInsets={automaticallyAdjustContentInsets}
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
        refreshControl={refreshControl}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={isShowTabBar ? bottomTabHeight : 0} // Add extra scroll space
        {...props}
      >
        {children}
      </KeyboardAwareScrollView>
    );
  }
);
