import { useLocalSearchParams, useRouter } from "expo-router";
import _ from "lodash";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Animated, { FadeInUp } from "react-native-reanimated";
import { KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import DraggableFlatList, {
  RenderItemParams,
  ScaleDecorator,
} from "react-native-draggable-flatlist";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

import { LoggedWorkoutPlanResponse } from "@/api/apiFunctions";
import { CollapsibleCardioCard } from "@/components/collapsible-cardio-card/CollapsibleCardioCard";
import { CollapsibleExerciseCard } from "@/components/collapsible-exercise-card/CollapsibleExerciseCard";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import DaysCalander from "@/components/days-calander/DaysCalander";
import EmptyComponent from "@/components/empty-component/EmptyComponent";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { SuccessModal } from "@/components/success-modal/SuccessModal";
import { replaceQuality } from "@/constants/stringUtils";
import { useActiveWorkoutSessionStore } from "@/store/activeWorkoutSessionStore";
import { useWorkoutPlan, WorkoutDay } from "@/store/workoutPlan";
import { useTheme, useThemedStyle } from "@/theme";
import { restDayDesc } from "@/utils/constants";
import { getFullDayNameFromISODate } from "@/utils/dateUtils";
import {
  getUTCDateWithCurrentTime,
  showConsoleLogs,
} from "@/utils/globalUtils";
import { styleProvider } from "./startWorkout.styles";
import { useStartWorkout } from "./useStartWorkout";
import { CustomLoader } from "@/components/custom-laoder/CustomLoader";
import { screenRoutes } from "@/constants/screenRoutes";
import IconButton from "@/components/icon-button/IconButton";
import { ExercisePickerBottomSheet } from "@/components/exercise-picker-sheet/ExercisePickerBottomSheet";
import { useAuth } from "@/store/auth";
import { Card } from "@/components/card/Card";

function createSessionFromLoggedData(
  loggedData: LoggedWorkoutPlanResponse,
  template: WorkoutDay
): WorkoutDay {
  const newSession = _.cloneDeep(template);
  newSession.workoutName = loggedData.workout_name;
  if (loggedData.warmup)
    newSession.warmup = { ...newSession.warmup, ...loggedData.warmup };
  if (loggedData.cardio)
    newSession.cardio = { ...newSession.cardio, ...loggedData.cardio };
  if (loggedData.coolDown)
    newSession.coolDown = { ...newSession.coolDown, ...loggedData.coolDown };

  newSession.exercises = template.exercises.map((templateExercise) => {
    const loggedExercise = loggedData.exercises.find(
      (ex) => ex.name === templateExercise.name
    );
    if (!loggedExercise) return templateExercise;

    const setsData = loggedExercise.sets.map((loggedSet) => ({
      rest: templateExercise.rest,
      repsPlaceholder: templateExercise.reps,
      weightPlaceholder: "10",
      ...loggedSet,
    }));
    return {
      ...templateExercise,
      sets: loggedExercise.sets.length,
      setsData: setsData,
    };
  });

  return newSession;
}

const StartWorkout = () => {
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [flowType, setFlowType] = useState<"add" | "substitute">("add");
  const { selectedDate: defaultSelectedDate } = useLocalSearchParams<{
    selectedDate: string;
  }>();
  const { userId } = useAuth.getState();
  const [subExerciseIndex, setSubExerciseIndex] = useState<number | null>(null);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(defaultSelectedDate);
  const [selectedExercise, setSelectedExercise] = useState("");
  const [isSessionInitialized, setIsSessionInitialized] = useState(false);

  const { workoutPlan, workoutId } = useWorkoutPlan();
  const {
    sessions,
    ensureSessionExists,
    updateSession,
    clearSession,
    resetSessions,
  } = useActiveWorkoutSessionStore();
  const [selectedFilter, setSelectedFilter] = useState("all");

  const {
    handleLogWorkout,
    logWorkoutLoading,
    workoutLoggedData,
    workoutLoggedLoading,
    exerciseList,
    exerciseListLoading,
    exerciseListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    query,
    setQuery,
    updateWorkout,
    deleteWorkoutExercise,
    substituteWorkoutExercise,
    updateWorkoutLoading,
    deleteWorkoutExerciseLoading,
    substituteWorkoutExerciseLoading,
    reorderExercises,
    reorderExercisesLoading,
  } = useStartWorkout(
    workoutId,
    selectedDate,
    selectedFilter === "all" ? undefined : selectedFilter,
    selectedExercise
  );

  const selectedDay = getFullDayNameFromISODate(selectedDate);
  showConsoleLogs(
    "--000--000--00--000--00--0000--000---0-SESSSION",
    sessions[selectedDate]
  );
  const activeWorkoutDay = sessions[selectedDate];

  showConsoleLogs(
    "--000--000--00--000--00--0000--000---0-activeWorkoutDay",
    activeWorkoutDay
  );

  useEffect(() => {
    setIsSessionInitialized(false);
  }, [selectedDate]);

  useEffect(() => {
    console.log(
      "IDRON",
      isSessionInitialized || !workoutPlan || workoutLoggedLoading
    );
    if (isSessionInitialized || !workoutPlan || workoutLoggedLoading) return;
    const workoutTemplateForDay = workoutPlan[selectedDay];
    if (!workoutTemplateForDay) {
      setIsSessionInitialized(true);
      return;
    }
    if (sessions[selectedDate]) {
      setIsSessionInitialized(true);
      return;
    }
    console.log("KIYA HOWA IDR A RAHA--");
    showConsoleLogs("TEMPALLALA", workoutTemplateForDay);
    if (workoutLoggedData && workoutLoggedData.length > 0) {
      const loggedData = workoutLoggedData[0];
      const newSession = createSessionFromLoggedData(
        loggedData,
        workoutTemplateForDay
      );
      updateSession(selectedDate, newSession);
    } else {
      ensureSessionExists(selectedDate, workoutTemplateForDay);
    }
    setIsSessionInitialized(true);
  }, [
    workoutPlan,
    workoutLoggedData,
    workoutLoggedLoading,
    isSessionInitialized,
    selectedDate,
    sessions,
  ]);

  const handleAddSet = (exerciseIndex: number) => {
    if (!activeWorkoutDay) return;
    const updatedWorkout = _.cloneDeep(activeWorkoutDay);
    const exercise = updatedWorkout.exercises[exerciseIndex];
    exercise.sets += 1;
    exercise.setsData.push({
      reps: "",
      weight: "",
      isCompleted: false,
      rest: exercise.rest,
      repsPlaceholder: "12-15",
      weightPlaceholder: "10",
    });
    updateSession(selectedDate, updatedWorkout);
  };

  const handleRemoveSet = (exerciseIndex: number) => {
    if (!activeWorkoutDay) return;
    const updatedWorkout = _.cloneDeep(activeWorkoutDay);
    const exercise = updatedWorkout.exercises[exerciseIndex];
    if (exercise.sets > 1) {
      exercise.sets -= 1;
      exercise.setsData.pop();
      updateSession(selectedDate, updatedWorkout);
    }
  };

  const handleSetComplete = (
    exerciseIndex: number,
    setIndex: number,
    reps: string,
    weight: number
  ) => {
    const currentState =
      useActiveWorkoutSessionStore.getState().sessions[selectedDate];
    if (!currentState) return;

    const updatedWorkout = _.cloneDeep(currentState);
    const targetSet =
      updatedWorkout.exercises[exerciseIndex].setsData[setIndex];
    targetSet.reps = reps;
    targetSet.weight = weight;
    targetSet.isCompleted = !targetSet.isCompleted;

    updateSession(selectedDate, updatedWorkout);
  };

  const handleSessionComplete = (
    type: "warmup" | "cardio" | "coolDown",
    duration: string,
    isCompleted: boolean
  ) => {
    const currentState =
      useActiveWorkoutSessionStore.getState().sessions[selectedDate];
    if (!currentState) return;

    const updatedWorkout = _.cloneDeep(currentState);
    const session = updatedWorkout[type];
    if (session) {
      session.duration = duration;
      session.isCompleted = isCompleted;
    }

    updateSession(selectedDate, updatedWorkout);
  };

  const handleMarkWorkoutComplete = () => {
    if (!activeWorkoutDay) return;
    const sanitizeSet = ({ repsPlaceholder, weightPlaceholder, ...rest }) =>
      rest;
    const exercises = activeWorkoutDay.exercises.map((exercise) => ({
      name: exercise.name,
      sets: exercise.setsData.map(sanitizeSet),
    }));
    const sanitizeSection = (section) => {
      if (!section?.duration) return undefined;
      const { weightPlaceholder, ...rest } = section;
      return rest;
    };
    const payload = {
      workout_id: workoutId,
      day: selectedDay,
      workout_name: activeWorkoutDay.workoutName ?? "",
      exercises,
      created_at: getUTCDateWithCurrentTime(selectedDate),
      cardio: sanitizeSection(activeWorkoutDay.cardio),
      coolDown: sanitizeSection(activeWorkoutDay.coolDown),
      warmup: sanitizeSection(activeWorkoutDay.warmup),
    };
    handleLogWorkout({
      payload,
      workout_history_id: workoutLoggedData?.[0]?._id,
      onSuccess: () => {
        setModalVisible(true);
        setTimeout(() => router.back(), 1000);
        setTimeout(() => {
          resetSessions();
        }, 1000);
      },
    });
  };

  const handleAddExercise = (exercise) => {
    try {
      bottomSheetRef.current?.dismiss();
      let payload = {
        exercise_id: exercise.id,
        user_id: userId,
        workout_plan_id: workoutId,
        day: selectedDay,
        exercises: [
          {
            name: exercise.display_name,
          },
        ],
        position: 0,
      };
      if (flowType === "substitute") {
        payload = {
          exercise_id: exercise.id,
          user_id: userId,
          workout_plan_id: workoutId,
          day: selectedDay,
          new_exercise: { ...exercise, name: exercise.display_name },
          exercise_index: subExerciseIndex,
        };
      }

      if (flowType === "substitute") {
        substituteWorkoutExercise({
          payload,
          onSuccess: () => {
            setTimeout(() => {
              resetSessions();
              setIsSessionInitialized(false);
            }, 2000);
          },
        });
      } else {
        updateWorkout({
          payload,
          onSuccess: () => {
            setTimeout(() => {
              resetSessions();
              setIsSessionInitialized(false);
            }, 2000);
          },
        });
      }
    } catch (error) {
      showConsoleLogs("Error adding exercise:", error);
    }
  };

  const handleDelete = (index, deleteStatus) => {
    try {
      const payload = {
        user_id: userId,
        workout_plan_id: workoutId,
        day: selectedDay,
        exercise_index: index,
        is_deleted: deleteStatus,
      };
      deleteWorkoutExercise({
        payload,
        onSuccess: () => {
          setTimeout(() => {
            resetSessions();
            setIsSessionInitialized(false);
          }, 2000);
        },
      });
    } catch (error) {
      showConsoleLogs("Error adding exercise:", error);
    }
  };

  const handleSubstitution = (name, index) => {
    setSubExerciseIndex(index);
    setSelectedExercise(name);
    setFlowType("substitute");
    bottomSheetRef.current?.present();
  };

  const warmupInitialSets = useMemo(() => {
    if (!activeWorkoutDay?.warmup?.duration) return [];
    return [
      {
        duration: activeWorkoutDay.warmup.duration,
        isCompleted: activeWorkoutDay.warmup.isCompleted ?? false,
      },
    ];
  }, [
    activeWorkoutDay?.warmup?.duration,
    activeWorkoutDay?.warmup?.isCompleted,
  ]);

  const cardioInitialSets = useMemo(() => {
    if (!activeWorkoutDay?.cardio?.duration) return [];
    return [
      {
        duration: activeWorkoutDay.cardio.duration,
        isCompleted: activeWorkoutDay.cardio.isCompleted ?? false,
      },
    ];
  }, [
    activeWorkoutDay?.cardio?.duration,
    activeWorkoutDay?.cardio?.isCompleted,
  ]);

  // Render function for draggable exercise items
  const renderDraggableExercise = ({
    item: exercise,
    getIndex,
    drag,
    isActive,
  }: RenderItemParams<any>) => {
    const exerciseIndex = getIndex();
    return (
      <ScaleDecorator>
        <Animated.View
          entering={FadeInUp.delay(exerciseIndex * 100).duration(150)}
        >
          <CustomView
            style={{ opacity: exercise?.is_deleted ? 0.4 : 1 }}
            pointerEvents={exercise?.is_deleted ? "none" : "auto"}
          >
            <TouchableOpacity
              onLongPress={drag}
              disabled={isActive}
              delayLongPress={200}
              activeOpacity={1}
            >
              <Card removeShadow innerContainerStyle={{ padding: 0 }}>
                <CustomView row flex centerContentVertically>
                  <IconButton
                    icon="dots-three-vertical"
                    iconLibrary="Entypo"
                    size={18}
                    color="#999"
                  />

                  <CustomView style={{ flex: 1 }}>
                    <CollapsibleExerciseCard
                      title={exercise.name}
                      image={{
                        uri: replaceQuality(
                          exercise.media?.gif_url,
                          "720",
                          "360"
                        ),
                      }}
                      initialSets={exercise.setsData}
                      progressiveOverloadData={
                        exercise.progressive_overload_mobile
                      }
                      containerStyle={styles.exerciseCard}
                      OnSetCompleted={(selectedSet, setIndex) =>
                        handleSetComplete(
                          exerciseIndex,
                          setIndex,
                          selectedSet.reps,
                          parseInt(selectedSet.weight, 10)
                        )
                      }
                      onAddSet={() => handleAddSet(exerciseIndex)}
                      onRemoveSet={() => handleRemoveSet(exerciseIndex)}
                      reps={exercise.reps}
                      sets={exercise.sets.toString()}
                      rest={exercise.rest}
                      onPressDetailsBtn={() => {
                        router.push({
                          pathname: screenRoutes.WORKOUT_DETAILS,
                          params: {
                            title: exercise.name,
                            detailsArr: exercise.detail_instructions,
                            abbreviations: exercise?.abbreviations
                              ? JSON.stringify(exercise?.abbreviations)
                              : undefined,
                            media: exercise?.media?.gif_url,
                          },
                        });
                      }}
                      onPressDelete={() =>
                        handleDelete(exercise?.exercise_index, true)
                      }
                      onPressSubstitution={() =>
                        handleSubstitution(
                          exercise.name,
                          exercise?.exercise_index
                        )
                      }
                      isDeleted={exercise?.is_deleted}
                      showDelete={true}
                      showSubstitution={true}
                    />
                  </CustomView>
                </CustomView>
              </Card>
            </TouchableOpacity>
          </CustomView>
          {exercise?.is_deleted && (
            <CustomView
              style={{
                position: "absolute",
                alignSelf: "center",
                top: "50%",
                transform: [{ translateY: -15 }],
              }}
            >
              <IconButton
                icon="rotate-ccw"
                onPress={() => handleDelete(exercise?.exercise_index, false)}
                size={30}
              />
            </CustomView>
          )}
        </Animated.View>
      </ScaleDecorator>
    );
  };

  const handleDragEnd = ({ data }) => {
    if (!activeWorkoutDay) return;

    // Update local state immediately for smooth UX
    const updatedWorkout = _.cloneDeep(activeWorkoutDay);
    updatedWorkout.exercises = data;
    updateSession(selectedDate, updatedWorkout);

    // Extract new order indices from the reordered data
    const newOrder = data.map((exercise) => exercise.exercise_index);
    const previousOrder = activeWorkoutDay.exercises.map(
      (exercise) => exercise.exercise_index
    );
    const isOrderSame = _.isEqual(newOrder, previousOrder);
    if (isOrderSame) {
      console.log("Exercise order unchanged — skipping API call");
      return;
    }

    // Call API to persist the new order
    const payload = {
      user_id: userId,
      workout_plan_id: workoutId,
      day: selectedDay,
      new_order: newOrder,
    };

    reorderExercises({
      payload,
      onSuccess: () => {
        console.log("Exercise order updated successfully");
        setTimeout(() => {
          resetSessions();
          setIsSessionInitialized(false);
        }, 2000);
      },
    });
  };

  // List header content (warmup, title, etc.)
  const ListHeaderComponent = () => (
    <>
      <CustomText style={styles.mainTitle} type="title">
        {activeWorkoutDay?.workoutName?.toLowerCase() === "rest"
          ? "Rest Day"
          : activeWorkoutDay?.workoutName}
      </CustomText>

      {/* Exercises Title Section */}
      {activeWorkoutDay?.exercises &&
        activeWorkoutDay?.exercises?.length > 0 && (
          <CustomView style={[styles.row, styles.title]}>
            <CustomText
              type="secondaryDefault"
              fontWeight="semibold"
              textColor="gray"
            >
              Exercises ({activeWorkoutDay.exercises.length})
            </CustomText>
            <TouchableOpacity
              onPress={() => {
                setSubExerciseIndex(null);
                setSelectedExercise("");
                setFlowType("add");
                bottomSheetRef.current?.present();
              }}
              style={styles.row}
            >
              <IconButton
                icon="plus"
                style={styles.plus}
                color={theme.pallet.white}
                pointerEvents="none"
              />
            </TouchableOpacity>
          </CustomView>
        )}

      {/* Warmup Card */}
      {activeWorkoutDay?.warmup && activeWorkoutDay?.warmup?.duration && (
        <CollapsibleCardioCard
          image={
            activeWorkoutDay.warmup.media?.gif_url
              ? {
                uri: replaceQuality(
                  activeWorkoutDay.warmup.media?.gif_url,
                  "720",
                  "360"
                ),
              }
              : require("@/assets/images/workout-exercise.png")
          }
          title={activeWorkoutDay.warmup.exercise}
          exercisesArr={[activeWorkoutDay.warmup.duration, "Warmup"]}
          initialSets={warmupInitialSets}
          OnSetCompleted={(data) =>
            handleSessionComplete("warmup", data.duration, data.isCompleted)
          }
          onPressDetailsBtn={() => {
            router.push({
              pathname: screenRoutes.WORKOUT_DETAILS,
              params: {
                title: "Warmup",
                detailsArr: activeWorkoutDay?.warmup?.detail_instructions
                  ? activeWorkoutDay?.warmup?.detail_instructions
                  : activeWorkoutDay?.warmup?.instructions
                    ? activeWorkoutDay?.warmup?.instructions
                    : "",
                abbreviations: activeWorkoutDay?.warmup?.abbreviations
                  ? JSON.stringify(activeWorkoutDay?.warmup?.abbreviations)
                  : undefined,
                media: activeWorkoutDay?.warmup?.media?.gif_url,
              },
            });
          }}
        />
      )}
    </>
  );

  // List footer content (cardio)
  const ListFooterComponent = () => (
    <>
      {activeWorkoutDay?.cardio &&
        activeWorkoutDay?.cardio?.type &&
        activeWorkoutDay?.cardio?.duration && (
          <CollapsibleCardioCard
            image={
              activeWorkoutDay?.cardio.media?.gif_url
                ? {
                  uri: replaceQuality(
                    activeWorkoutDay?.cardio.media?.gif_url,
                    "720",
                    "360"
                  ),
                }
                : require("@/assets/images/workout-exercise.png")
            }
            title={activeWorkoutDay.cardio.type ?? ""}
            exercisesArr={[activeWorkoutDay.cardio.duration, "Cardio"]}
            initialSets={cardioInitialSets}
            OnSetCompleted={(data) =>
              handleSessionComplete("cardio", data.duration, data.isCompleted)
            }
            onPressDetailsBtn={() => {
              router.push({
                pathname: screenRoutes.WORKOUT_DETAILS,
                params: {
                  title: "Cardio",
                  detailsArr: activeWorkoutDay?.cardio?.detail_instructions,
                  coolDownInstructions:
                    "Take a moment to stretch your body as needed to help relax your muscles and gradually lower your heart rate after the activity.",
                  abbreviations: activeWorkoutDay?.cardio?.abbreviations
                    ? JSON.stringify(activeWorkoutDay?.cardio?.abbreviations)
                    : undefined,
                  media: activeWorkoutDay?.cardio?.media?.gif_url,
                },
              });
            }}
          />
        )}
    </>
  );

  const isLoadingScreen =
    workoutLoggedLoading ||
    updateWorkoutLoading ||
    !isSessionInitialized ||
    deleteWorkoutExerciseLoading ||
    substituteWorkoutExerciseLoading ||
    reorderExercisesLoading

  showConsoleLogs("WARMPP", warmupInitialSets);

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader showBackButton isShowRightBtn={false} />
        <CustomView style={styles.daysWrapper}>
          <DaysCalander
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            containerStyle={styles.DaysCalanderContainer}
          >
            <CustomView style={styles.innerCalanderContainer}>
              {isLoadingScreen ? (
                <CustomView
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <CustomLoader size="large" />
                </CustomView>
              ) : (
                <KeyboardAvoidingView
                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                  style={{ flex: 1 }}
                  keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
                >
                  <GestureHandlerRootView style={{ flex: 1 }}>
                    <CustomView style={{ flex: 1 }}>
                      <DraggableFlatList
                        data={activeWorkoutDay?.exercises ?? []}
                        renderItem={
                          activeWorkoutDay?.exercises?.length > 0
                            ? renderDraggableExercise
                            : undefined
                        }
                        keyExtractor={(item, index) => `${item.name}-${index}`}
                        onDragEnd={handleDragEnd}
                        ListHeaderComponent={ListHeaderComponent}
                        ListFooterComponent={ListFooterComponent}
                        ListEmptyComponent={
                          !activeWorkoutDay?.cardio?.type ? (
                            <EmptyComponent
                              title={activeWorkoutDay?.workoutName ? "" : "Rest Day"}
                              desc={restDayDesc}
                              containerStyle={styles.emptyContainer}
                              descTextAlignment="left"
                              titleTextAlignment="left"
                              titleStyle={styles.emptyTitle}
                              descStyle={styles.emptyDescStyle}
                            />
                          ) : null
                        }
                        contentContainerStyle={styles.scrollContainer}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        keyboardDismissMode="on-drag"
                      />
                    </CustomView>
                  </GestureHandlerRootView>
                </KeyboardAvoidingView>
              )}
            </CustomView>
          </DaysCalander>
        </CustomView>

        {/* Bottom Button */}
        {activeWorkoutDay?.exercises &&
          activeWorkoutDay?.exercises?.length > 0 &&
          !isLoadingScreen && (
            <CustomView style={styles.bottomContainer}>
              <CustomButton
                title={
                  workoutLoggedData?.[0]?._id
                    ? "Update Workout"
                    : "Mark Completed"
                }
                onPress={handleMarkWorkoutComplete}
                isLoading={logWorkoutLoading}
              />
            </CustomView>
          )}
      </CustomView>

      <ExercisePickerBottomSheet
        ref={bottomSheetRef}
        exerciseList={exerciseList}
        exerciseListLoading={exerciseListLoading}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
        localQuery={query}
        setLocalQuery={setQuery}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        onSelectExercise={(exercise) => {
          handleAddExercise(exercise);
        }}
        onClose={() => {
          bottomSheetRef.current?.dismiss();
        }}
      />

      <SuccessModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        message="Well done! Another step closer to your goals — keep pushing! 💪"
      />
    </Screen>
  );
};

export default StartWorkout;
