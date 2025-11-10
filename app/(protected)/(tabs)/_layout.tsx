import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { MyTabBar } from "@/components/tab-bar/TabBar";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";

export default function TabLayout() {
  // const router = useRouter();
  // const [isReady, setIsReady] = useState(false);
  // const { isFontsLoaded } = useCustomFonts();

  // const { isAuthenticated, userId, isOnboardingComplete } = useAuth(
  //   (state) => state
  // );
  // console.log("splash screen", isAuthenticated, !isOnboardingComplete, !userId);
  // useEffect(() => {
  //   if (isFontsLoaded && isReady) {
  //     SplashScreen.hideAsync();
  //   }
  // }, [isFontsLoaded, isReady]);

  // useEffect(() => {
  //   if (isFontsLoaded) {
  //     if (!isAuthenticated) {
  //       setIsReady(true);
  //       router.replace("/splash");
  //     }
  //     console.log(isAuthenticated, !isOnboardingComplete);
  //     if (isAuthenticated && !isOnboardingComplete && !userId) {
  //       setIsReady(true);
  //       router.replace("/onboarding");
  //     }
  //   }
  // }, [isFontsLoaded, isAuthenticated, userId]);

  // if (!isFontsLoaded) {
  //   return null;
  // }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: "absolute",
          },
          default: {},
        }),
      }}
      tabBar={(props) => <MyTabBar {...props} />}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",

          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="(workout)"
        options={{
          title: "Workout",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="paperplane.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="(nutrition)"
        options={{
          href: null,
          title: "Nutrition",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="paperplane.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="(profile)"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={26} name="paperplane.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
