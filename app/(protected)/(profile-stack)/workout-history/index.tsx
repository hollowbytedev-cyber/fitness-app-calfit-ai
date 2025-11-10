import { WorkoutHistoryType } from "@/api/apiTypes";
import { SVG } from "@/assets/svg/RootSVG";
import { CustomFlatList } from "@/components/custom-flat-list/CustomFlatList";
import { CustomView } from "@/components/custom-view/CustomView";
import EmptyComponent from "@/components/empty-component/EmptyComponent";
import { LogCard } from "@/components/log-card/LogCard";
import LogExerciseCard from "@/components/log-exercise-card/LogExerciseCard";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { ProgressIndicator } from "@/components/progress-indicator/ProgressIndicator";
import { Screen } from "@/components/screen/Screen";
import { WithProgress } from "@/components/with-progress/WithProgress";
import { screenRoutes } from "@/constants/screenRoutes";
import { ss, useTheme, useThemedStyle } from "@/theme";
import { useRouter } from "expo-router";
import React from "react";
import { useWorkoutLogs } from "./useWorkoutLogs";
import { styleProvider } from "./workoutHistory.styles";

const WorkoutHistory = () => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useWorkoutLogs();
  const exerciseLogsData = data?.pages.flatMap((page) => page.data) || [];
  const totalWorkouts = data?.pages?.[0]?.pagination.total_workouts;
  console.log("exerciseLogsData", exerciseLogsData);

  const renderItem = ({ item, index }: { item: WorkoutHistoryType }) => {
    const exercises = item?.exercises?.flatMap((item) => item?.name);

    return (
      <CustomView style={styles.renderItem}>
        <LogExerciseCard
          title={item?.workout_name}
          date={item?.logged_at ?? item?.created_at}
          totalMins=""
          pillsArr={exercises}
          exercisesCount={item?.number_of_exercises}
          index={index}
          onPress={() =>
            router.push({
              pathname: screenRoutes.WORKOUT_LOG_DETAILS,
              params: {
                exercisesData: JSON.stringify(item?.exercises),
                workoutName: item?.workout_name,
              },
            })
          }
        />
      </CustomView>
    );
  };

  const keyExtractor = (_item: any, index: number) => index.toString();

  return (
    <Screen
      ignoreBottomInsets
      screenWithDefaultHorizontalPadding
      containerStyle={styles.mainContainer}
    >
      <PrimaryHeader title="Workout History" isShowRightBtn={false} />
      <WithProgress isLoading={isLoading} centered>
        {exerciseLogsData?.length && (
          <LogCard
            title="Total Workouts"
            icon={<SVG.LogDumbellPurple height={ss(16)} width={ss(16)} />}
            onPress={() => { }}
            rightText={totalWorkouts ?? 0}
            iconContainer={styles.iconContainer}
          />
        )}
        {/* <LogCard
          title="Total Time"
          icon={
            <SVG.ClockSummaryIcon
              stroke={theme.pallet.aquaGreen}
              height={ss(20)}
              width={ss(20)}
            />
          }
          onPress={() => {}}
          rightText={"290 min"}
          iconContainer={styles.timeIconContainer}
        /> */}
        <CustomFlatList
          data={exerciseLogsData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.contentContainer}
          style={styles.scrollContainer}
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ProgressIndicator
                color={theme.pallet.primaryBtn}
                size={"small"}
              />
            ) : null
          }
          refreshing={isLoading}
          ListEmptyComponent={
            <EmptyComponent
              title="Nothing Here Yet!"
              desc="You’ll see your workout logs here after you complete a session."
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

export default WorkoutHistory;
