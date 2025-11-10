import { CheckinLogCard } from "@/components/check-log-card/CheckinLogCard";
import { CustomFlatList } from "@/components/custom-flat-list/CustomFlatList";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";
import { screenRoutes } from "@/constants/screenRoutes";
import { useThemedStyle } from "@/theme";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity } from "react-native";
import { useWeeklyCheckinLog } from "./useWeeklyCheckinLog";
import { styleProvider } from "./weeklyCheckinLog.styles";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import EmptyComponent from "@/components/empty-component/EmptyComponent";
import Animated, { FadeInUp } from "react-native-reanimated";

const WeeklyCheckinLog = () => {
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();

  const { weeklyCheckinLogs, isLoadingWeeklyCheckInLogs } =
    useWeeklyCheckinLog();

  const renderItem = ({ item, index }: any) => {
    const { created_at, weekly_checklist_submit } = item;

    return (
      <Animated.View
        style={styles.renderItem}
        entering={FadeInUp.delay(index * 100).duration(500)}
      >
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: screenRoutes.WEEKLY_CHECKIN,
              params: {
                submittedAnswers: JSON.stringify(weekly_checklist_submit ?? {}),
                isEditEnabled: index === 0 ? "true" : "false",
              },
            })
          }
          style={styles.renderItem}
        >
          <CheckinLogCard date={created_at} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <Screen
      screenWithDefaultHorizontalPadding
      containerStyle={styles.mainContainer}
      ignoreBottomInsets
    >
      <PrimaryHeader title="Weekly Check-in Log" isShowRightBtn={false} />

      <WithProgress centered isLoading={isLoadingWeeklyCheckInLogs}>
        <CustomFlatList
          data={weeklyCheckinLogs?.data ?? []}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.contentContainer}
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyComponent
              title="Nothing Here Yet!"
              desc="Your check-ins will show up once you log them."
              titleStyle={styles.emptyTitle}
              descTextAlignment="center"
              containerStyle={styles.emptyContainer}
            />
          }
        />
      </WithProgress>
    </Screen>
  );
};

export default WeeklyCheckinLog;
