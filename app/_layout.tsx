import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { MenuProvider } from "react-native-popup-menu";
import { ThemeProvider, createTheme } from "../theme/ThemeProvider";
import { extendedTheme } from "../theme/theme";
import { CameraProvider } from "@/components/camera/CameraProvider";
import { Text, TextInput } from "react-native";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import config from "@/config";

import { QueryClientProvider, focusManager, onlineManager } from "@tanstack/react-query";
import { useAppState } from "@react-native-community/hooks";
import { queryClient } from "@/api/queryClient";
import { useEffect } from "react";
import NetInfo from "@react-native-community/netinfo";

// Keep splash visible until ready
SplashScreen.preventAutoHideAsync();

// Disable global font scaling
(Text as any).defaultProps = { ...(Text as any).defaultProps, allowFontScaling: false };
(TextInput as any).defaultProps = { ...(TextInput as any).defaultProps, allowFontScaling: false };

onlineManager.setEventListener(setOnline => {
  return NetInfo.addEventListener(state => {
    const isOnline = !!(state.isConnected && state.isInternetReachable);
    setOnline(isOnline);
  });
});
export default function RootLayout() {
  createTheme(extendedTheme);

  if (__DEV__) {
    require("../ReactotronConfig");
  }

  // Configure Google Sign-In once
  useEffect(() => {
    GoogleSignin.configure({
      iosClientId: config.iosClientId,
      webClientId: config.webClientId,
      profileImageSize: 150,
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <CameraProvider>
              <MenuProvider>
                <StatusBar style="auto" />
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="(protected)" />
                </Stack>
              </MenuProvider>
            </CameraProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
