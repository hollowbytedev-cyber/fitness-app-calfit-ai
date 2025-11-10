import { SplashScreen, Stack, useRouter } from "expo-router";
import LottieView from "lottie-react-native";
import React, { useEffect, useRef, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import * as Linking from "expo-linking"; 
import { Airbridge } from "airbridge-react-native-sdk";

import { CustomView } from "@/components/custom-view/CustomView";
import { useCustomFonts } from "@/hooks/useCustomFonts";
import SubscriptionService from "@/services/SubscriptionService";
import { useAuth } from "@/store/auth";
import { getSubscriptionStatus } from "@/utils/subscriptionCheck";
import { useOnboarding } from "../onboarding/useOnboarding";
import { useAppRouter } from "./(tabs)/useAppRouter";
import { showErrorToast } from "@/utils/toastUtils";
import { registerToken } from "@/api/apiFunctions";
import { useCampaignStore } from "@/store/campaignStore";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldShowAlert: true
  }),
});

function handleRegistrationError(errorMessage: string) {
  // alert(errorMessage);
  showErrorToast(errorMessage)
  throw new Error(errorMessage);
}

async function registerForPushNotificationsAsync() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync({
        ios: {
          allowAlert: true,
          allowBadge: true,
          allowSound: true,
        },
      });
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      handleRegistrationError('Permission not granted to get push token for push notification!');
      return;
    }
    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
    if (!projectId) {
      handleRegistrationError('Project ID not found');
    }
    try {
      const pushTokenString = (
        await Notifications.getExpoPushTokenAsync({
          projectId,
        })
      ).data;
      console.log(pushTokenString);
      return pushTokenString;
    } catch (e: unknown) {
      handleRegistrationError(`${e}`);
    }
  } else {
    handleRegistrationError('Must use physical device for push notifications');
  }
}

export default function ProtectedLayout() {
  const router = useRouter();
  const animation = useRef<LottieView>(null);

  const [showAnimation, setShowAnimation] = useState(false);
  const [isRoutingHandled, setIsRoutingHandled] = useState(false);

  const { isLoading } = useAppRouter();
  const { isFontsLoaded } = useCustomFonts();
  const {
    isAuthenticated,
    userId,
    isOnboardingComplete,
    isTokenRegistered,
    setExpoPushToken,
    setTokenRegistered,
  } = useAuth((state) => state);
  const { handleUpdateOnboarding } = useOnboarding();

  const setCampaign = useCampaignStore(state => state.setCampaign);


  // 🔹 Handle navigation routing
  useEffect(() => {
    const handleRouting = async () => {
      if (isFontsLoaded) {
        if (!isAuthenticated) {
          router.replace("/splash");
        } else if (isAuthenticated && !isOnboardingComplete && !userId) {
          router.replace("/onboarding");
        } else if (isAuthenticated && userId) {
          SubscriptionService.getInstance().initialize(userId);

          try {
            const status = await getSubscriptionStatus();
            if (!status) {
              console.log(
                "No active subscription found. Attempting restore..."
              );
              const restoredInfo =
                await SubscriptionService.getInstance().restorePurchases();
              console.log("Restored Info:", restoredInfo);
            }
          } catch (error) {
            console.error("Error during subscription check/restore:", error);
          } finally {
            const finalStatus = await getSubscriptionStatus();
            if (finalStatus) {
              handleUpdateOnboarding({ subscription_plan: finalStatus });
            }
          }
        }
        setIsRoutingHandled(true);
        SplashScreen.hideAsync();
      }
    };
    handleRouting();
  }, [isFontsLoaded, isAuthenticated, userId, isOnboardingComplete]);

  // 🔹 Control Lottie splash animation visibility
  useEffect(() => {
    if (isLoading) {
      setShowAnimation(true);
    } else {
      setShowAnimation(false);
    }
  }, [isLoading]);

  useEffect(() => {
    const shouldRegister =
      isAuthenticated && userId && isOnboardingComplete && !isTokenRegistered;

    if (!shouldRegister) return;

    // Delay slightly to ensure onboarding transition finishes
    const timeout = setTimeout(async () => {
      try {
        const token = await registerForPushNotificationsAsync();
        if (!token) return;

        setExpoPushToken(token);

        const deviceId = Device.osBuildId;
        const deviceName = Device.deviceName;
        const tokenData = {
          user_id: userId,
          expo_push_token: token,
          device_id: deviceId,
          device_name: deviceName,
        };

        await registerToken(tokenData);
        setTokenRegistered(true);
      } catch (error) {
        console.log("Failed to register token:", error);
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isAuthenticated, userId, isOnboardingComplete, isTokenRegistered]);

  useEffect(() => {
    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log("Notification received:", notification);
      }
    );

    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("Notification response:", response);
      });

    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
  }, []);

  useEffect(() => {
    console.log("🎯 Setting up Airbridge listener for deferred links...");

    Airbridge.setOnDeeplinkReceived((deeplink) => {
      console.log("📲 Airbridge deeplink received:", deeplink);

      if (deeplink) {
        try {
          const parsedUrl = Linking.parse(deeplink);
          console.log("📦 Parsed Airbridge URL:", parsedUrl);
          console.log("🔍 Airbridge query params:", parsedUrl.queryParams);

          const campaign = parsedUrl.queryParams?.campaign as string;

          if (campaign) {
            console.log("✅ Airbridge campaign found:", campaign);
            setCampaign(campaign);
          }

          return false;
        } catch (error) {
          console.error("❌ Error parsing Airbridge link:", error);
        }
      }
    });

    // Cleanup
    return () => {};
  }, [setCampaign]);

  return (
    <View style={styles.container}>
      {/* Render main stack only when splash is hidden */}
      {isFontsLoaded && isRoutingHandled && !showAnimation && (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      )}

      {/* Splash animation overlay */}
      {showAnimation && (
        <CustomView
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "black",
            zIndex: 9999,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <LottieView
            ref={animation}
            autoPlay
            loop
            style={StyleSheet.absoluteFill}
            source={require("@/assets/lottie/splash-screen.json")}
          />
        </CustomView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
