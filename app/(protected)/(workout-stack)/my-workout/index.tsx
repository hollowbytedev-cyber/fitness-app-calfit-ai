import React, { useState } from "react";
import { View, FlatList, Modal, TouchableOpacity, ActivityIndicator } from "react-native";
import { Screen } from "@/components/screen/Screen";
import { CustomView } from "@/components/custom-view/CustomView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { CustomText } from "@/components/custom-text/CustomText";
import CustomButton from "@/components/custom-button/CustomButton";
import { Card } from "@/components/card/Card";
import IconButton from "@/components/icon-button/IconButton";
import { TopTabs } from "@/components/top-tabs/TopTabs";
import { useTheme, useThemedStyle } from "@/theme";
import { styleProvider } from "./myWorkout.styles";
import { SVG } from "@/assets/svg/RootSVG";
import { useMyWorkouts } from "./useMyWorkouts";
import { showConsoleLogs } from "@/utils/globalUtils";
import { router } from "expo-router";
import { screenRoutes } from "@/constants/screenRoutes";
import { Ionicons } from "@expo/vector-icons";
import { CustomLoader } from "@/components/custom-laoder/CustomLoader";
import { format,formatDistanceToNow } from "date-fns";

export default function MyWorkoutsScreen() {
  const styles = useThemedStyle(styleProvider);
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<string | null>(null);

  const {
    customWorkoutsList,
    customWorkoutLoading,
    hasNextWorkoutsPage,
    isFetchingNextWorkoutsPage,
    fetchNextWorkoutsPage,
    customWorkoutHistory,
    handleDeleteWorkout,
    hasNextHistoryPage,
    isFetchingNextHistoryPage,
    fetchNextHistoryPage,
  } = useMyWorkouts();

  const exerciseLogsData = customWorkoutHistory?.pages.flatMap((page) => page.data) || [];

  const tabs = [{ label: "Saved Workouts" }, { label: "History" }];

  const formattedWorkouts = (customWorkoutsList || [])?.map((workout) => ({
    id: workout._id,
    name: workout.workout_name,
    exerciseCount: workout.exercises?.length || 0,
    exercises: workout.exercises || [],
    lastPerformed: workout?.last_performed
    ? formatDistanceToNow(new Date(workout.last_performed), { addSuffix: true })
    : undefined,
  }));

  const formattedExerciseLogs = exerciseLogsData?.map((log) => ({
    id: log._id,
    name: log.workout_name,
    exerciseCount: log.number_of_exercises || log.exercises?.length || 0,
    date: format(log.created_at, "MMMM d, yyyy"),
    duration: format(log.created_at, "hh:mm a"),
    exercises: log.exercises || [],
    day: log.day,
  }));

  const openDeleteModal = (id: string) => {
    setSelectedWorkoutId(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = () => {
    if (selectedWorkoutId) {
      handleDeleteWorkout(selectedWorkoutId);
    }
    setDeleteModalVisible(false);
    setSelectedWorkoutId(null);
  };

  if (customWorkoutLoading) {
    return (
      <CustomLoader fullScreen size="large" />
    );
  }

  // 💤 Empty state
  if (!customWorkoutsList?.length) {
    return (
      <Screen>
        <CustomView style={styles.container}>
          <PrimaryHeader title="My Workouts" isShowRightBtn={false} />

          <CustomView style={styles.emptyStateContainer}>
            <Ionicons name="barbell-outline" size={64} color="#B0B0B0" />
            <CustomText type="subtitle" style={styles.emptyStateText}>
              No workouts found.
            </CustomText>

            {/* 👇 Button directly under the text */}
            <CustomButton
              title="Create New Workout"
              iconName="plus"
              onPress={() => router.push(screenRoutes.CREATE_WORKOUT)}
              containerStyle={styles.emptyButton}
              textType="secondaryDefault"
            />
          </CustomView>
        </CustomView>
      </Screen>
    );
  }

  const renderSavedWorkoutCard = ({ item }: any) => (
    <Card innerContainerStyle={styles.workoutCard}>
      <CustomView row centerContentVertically style={styles.workoutHeader}>
        <CustomView style={{ flex: 1 }}>
          <CustomText type="subtitle" fontWeight="semibold">
            {item.name}
          </CustomText>
          <CustomText type="medium" textColor="gray" style={{ marginTop: 4 }}>
            {item.exerciseCount} exercises
          </CustomText>
        </CustomView>
        <CustomView row style={styles.workoutActions}>
          <IconButton
            icon="edit"
            onPress={() =>
              router.push({
                pathname: screenRoutes.CREATE_WORKOUT,
                params: { isEditing: true, id: item.id },
              })
            }
          />
          <IconButton icon="trash-2" onPress={() => openDeleteModal(item.id)} />
        </CustomView>
      </CustomView>

      {item.lastPerformed && (
        <CustomView row centerContentVertically style={{ marginTop: 8 }}>
          <IconButton
            icon="clock"
            color={"#494949"}
            pointerEvents="none"
          />
          <CustomText type="medium" textColor="gray" style={{ marginLeft: 8 }}>
            Last performed {item.lastPerformed}
          </CustomText>
        </CustomView>
      )}

      <CustomButton
        title="Start Workout"
        iconName="play"
        onPress={() =>
          router.push({
            pathname: screenRoutes.START_MY_WORKOUT,
            params: { data: JSON.stringify(item) },
          })
        }
        containerStyle={styles.startButton}
        textType="secondaryDefault"
      />
    </Card>
  );

  const renderHistoryCard = ({ item }: any) => (
    <TouchableOpacity onPress={() =>
        router.push({
          pathname: screenRoutes.WORKOUT_LOG_DETAILS,
          params: {
            exercisesData: JSON.stringify(item?.exercises),
            workoutName: item?.name,
          },
        })
    } >

      <Card innerContainerStyle={styles.historyCard}>
        <CustomView row centerContentVertically style={styles.historyHeader}>
          <CustomView style={{ flex: 1 }}>
            <CustomText type="subtitle" fontWeight="semibold">
              {item.name}
            </CustomText>
            <CustomText type="medium" textColor="gray" style={{ marginTop: 4 }}>
              {item.exerciseCount} exercises
            </CustomText>
          </CustomView>
          <CustomView style={styles.historyMeta}>
            <CustomText type="medium" textAlignment="right">
              {item.date}
            </CustomText>
            <CustomText type="medium" textColor="gray" textAlignment="right" style={{ marginTop: 2 }}>
              {item.duration}
            </CustomText>
          </CustomView>
        </CustomView>
      </Card>
    </TouchableOpacity>
  );

  const renderSavedWorkoutsFooter = () =>
    isFetchingNextWorkoutsPage ? (
      <View style={styles.footerLoader}>
        <ActivityIndicator color={theme.pallet.primaryBtn} />
      </View>
    ) : null;

  const renderHistoryFooter = () =>
    isFetchingNextHistoryPage ? (
      <View style={styles.footerLoader}>
        <ActivityIndicator color={theme.pallet.primaryBtn} />
      </View>
    ) : null;
    

  return (
    <Screen>
      <CustomView style={styles.container}>
        <PrimaryHeader title="My Workouts" isShowRightBtn={false} />
        <TopTabs
          tabs={tabs}
          selectedIndex={selectedTab}
          onTabChange={setSelectedTab}
          containerStyle={styles.tabContainer}
          moverStyle={styles.tabMover}
        />
        <CustomView style={{ flex: 1 }}>
          {selectedTab === 0 ? (
            <FlatList
              data={formattedWorkouts}
              renderItem={renderSavedWorkoutCard}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              onEndReached={() => {
                showConsoleLogs("onEndReached called - Saved Workouts");
                if (hasNextWorkoutsPage && !isFetchingNextWorkoutsPage) {
                  fetchNextWorkoutsPage();
                }
              }}
              onEndReachedThreshold={0.2}
              ListFooterComponent={renderSavedWorkoutsFooter}
              ListEmptyComponent={() => (
                <CustomView
                  flex
                  centerContentVertically
                  centerContentHorizontaly
                >
                  <CustomText>Nothing here</CustomText>
                </CustomView>
              )}
            />
          ) : (
            <FlatList
              data={formattedExerciseLogs}
              renderItem={renderHistoryCard}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              onEndReached={() => {
                showConsoleLogs("onEndReached called");
                console.log(
                  "okoko",
                  hasNextHistoryPage && !isFetchingNextHistoryPage
                );
                if (hasNextHistoryPage && !isFetchingNextHistoryPage) {
                  fetchNextHistoryPage();
                }
              }}
              onEndReachedThreshold={0.2}
              ListFooterComponent={renderHistoryFooter}
              ListEmptyComponent={() => (
                <CustomView
                  flex
                  centerContentVertically
                  centerContentHorizontaly
                >
                  <CustomText>Nothing here</CustomText>
                </CustomView>
              )}
            />
          )}
        </CustomView>

        {selectedTab === 0 && (
          <CustomButton
            title="Create New Workout"
            iconName="plus"
            onPress={() => router.replace(screenRoutes.CREATE_WORKOUT)}
            containerStyle={styles.footerButton}
            textType="secondaryDefault"
          />
        )}
      </CustomView>

      {/* 🗑 Delete Confirmation Modal */}
      <CustomView>
        <Modal
          visible={deleteModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setDeleteModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <CustomText
                type="subtitle"
                fontWeight="semibold"
                style={styles.modalTitle}
              >
                Delete Workout?
              </CustomText>
              <CustomText type="medium" textColor="gray" textAlignment="center">
                Are you sure you want to delete this workout? This action cannot
                be undone.
              </CustomText>

              <View style={styles.modalButtonRow}>
                <CustomButton
                  title="Cancel"
                  onPress={() => setDeleteModalVisible(false)}
                  containerStyle={styles.cancelButton}
                />
                <CustomButton
                  title="Delete"
                  onPress={confirmDelete}
                  containerStyle={styles.deleteButton}
                />
              </View>
            </View>
          </View>
        </Modal>
      </CustomView>
    </Screen>
  );
}
