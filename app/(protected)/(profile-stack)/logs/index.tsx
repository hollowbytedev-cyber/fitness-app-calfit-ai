import { useThemedStyle } from "@/theme";
import React from "react";
import { styleProvider } from "./logs.styles";

import { SVG } from "@/assets/svg/RootSVG";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { LogCard } from "@/components/log-card/LogCard";
import { useRouter } from "expo-router";
import { screenRoutes } from "@/constants/screenRoutes";
import { handlePremiumFeature } from "@/utils/subscriptionCheck";

const Logs = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();

  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.mainContainer}
    >
      <PrimaryHeader title="Logs" isShowRightBtn={false} />
      <LogCard
        title="Workouts"
        icon={<SVG.LogDumbell />}
        onPress={() => handlePremiumFeature(() => router.push(screenRoutes.LOGS_WORKOUT_HISTORY))}
      />
      <LogCard
        title="Nutrition"
        icon={<SVG.LogNutrition />}
        onPress={() => handlePremiumFeature(() => {
          // Navigate to nutrition log history
          console.log('Navigate to nutrition log history');
        })}
      />
      <LogCard
        title="Weekly Check-in"
        icon={<SVG.LogCheckin />}
        onPress={() => handlePremiumFeature(() => router.push(screenRoutes.LOGS_CHECKIN_HISTORY))}
      />
      <LogCard title="Pictures" icon={<SVG.LogPicture />} onPress={() => {}} />
    </Screen>
  );
};

export default Logs;
