import { CollapsibleExerciseCard } from "@/components/collapsible-exercise-card/CollapsibleExerciseCard";
import CustomButton from "@/components/custom-button/CustomButton";
import { CustomKeyboardAwareScrollView } from "@/components/custom-keyboard-aware-scroll-view/CustomKeyboardAwareScrollView";
import { CustomText } from "@/components/custom-text/CustomText";
import { CustomView } from "@/components/custom-view/CustomView";
import EmptyComponent from "@/components/empty-component/EmptyComponent";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { SuccessModal } from "@/components/success-modal/SuccessModal";
import { useTheme, useThemedStyle } from "@/theme";
import { restDayDesc } from "@/utils/constants";
import { showConsoleLogs } from "@/utils/globalUtils";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import Animated, { FadeInUp } from "react-native-reanimated";
import { styleProvider } from "./startMyWorkout.styles";
import { useStartMyWorkout } from "./useStartMyWorkout";
import { CollapsibleCardioCard } from "@/components/collapsible-cardio-card/CollapsibleCardioCard";
import { ExercisePickerBottomSheet } from "@/components/exercise-picker-sheet/ExercisePickerBottomSheet";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { CustomLoader } from "@/components/custom-laoder/CustomLoader";
import { useAuth } from "@/store/auth";
import { screenRoutes } from "@/constants/screenRoutes";

const StartMyWorkout = () => {
  const { data: paramData } = useLocalSearchParams();
  const { userId } = useAuth.getState();
  const [data, setData] = useState(JSON.parse(paramData));
  const theme = useTheme();
  const styles = useThemedStyle(styleProvider);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState<
    number | null
  >(null);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedExerciseName, setSelectedExerciseName] = useState("");

  const { selectedDate: defaultSelectedDate } = useLocalSearchParams<{
    selectedDate: string;
  }>();

  const [selectedDate, setSelectedDate] = useState(defaultSelectedDate);

  const {
    handleLogWorkout,
    logWorkoutLoading,
    handleUpdateWorkout,
    updateWorkoutLoading,
    exerciseList,
    exerciseListLoading,
    exerciseListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    query,
    setQuery,
  } = useStartMyWorkout(
    data?.id,
    selectedDate,
    selectedFilter === "all" ? undefined : selectedFilter,
    selectedExerciseName
  );

  showConsoleLogs("DATDTATDTA", data);

  const updateExerciseSets = useCallback(
    (exerciseName: string, newSets: any) => {
      showConsoleLogs("Updated sets for:", exerciseName, newSets);

      setData((prev) => ({
        ...prev,
        exercises:
          prev?.exercises?.map((ex) => {
            if (ex.display_name !== exerciseName) return ex;

            // Ensure setsData is always an array
            const currentSets = Array.isArray(ex.setsData) ? ex.setsData : [];

            // If newSets is an array → replace; if single object → append
            const updatedSets = Array.isArray(newSets)
              ? newSets
              : [...currentSets, newSets];

            return {
              ...ex,
              setsData: updatedSets,
            };
          }) || [],
      }));
    },
    []
  );

  const handleSubstitution = (exerciseName: string, index: number) => {
    setSelectedExerciseIndex(index);
    setSelectedExerciseName(exerciseName);
    bottomSheetRef.current?.present();
  };

  const handleExerciseSubstitute = async (newExercise: any) => {
    try {
      bottomSheetRef.current?.dismiss();

      if (selectedExerciseIndex === null) return;

      // Create updated exercises array with the new exercise
      const updatedExercises = [...data.exercises];

      // Replace the old exercise with the new one, preserving structure
      updatedExercises[selectedExerciseIndex] = {
        id: newExercise.id,
        display_name: newExercise.display_name ?? newExercise.name,
        sets: newExercise.sets ?? updatedExercises[selectedExerciseIndex].sets,
        reps: newExercise.reps ?? updatedExercises[selectedExerciseIndex].reps,
        rest: newExercise.rest ?? updatedExercises[selectedExerciseIndex].rest,
        weight:
          newExercise.weight ?? updatedExercises[selectedExerciseIndex].weight,
        muscle_group:
          newExercise.muscle_groups ?? newExercise.muscle_group ?? [],
        gif_urls: Array.isArray(newExercise.gif_urls)
          ? newExercise.gif_urls
          : Object.values(newExercise.gif_urls ?? {}),
        setsData: [],
      };

      const payload = {
        user_id: userId,
        workout_name: data.name,
        name: data.name,
        exercises: updatedExercises.map((ex) => ({
          exercise_id: ex.id ?? ex.exercise_id,
          display_name: ex.display_name,
          sets: ex.sets,
          reps: ex.reps,
          rest: ex.rest,
          weight: ex.weight,
          muscle_group: ex.muscle_group,
          gif_urls: Array.isArray(ex.gif_urls) ? ex.gif_urls : [ex.gif_urls],
          order: ex.order,
          detail_instructions: ex.detail_instructions,
        })),
      };

      // Call API to update workout
      await handleUpdateWorkout({
        workoutId: data.id,
        payload,
      });

      // Success handling
      showConsoleLogs("Exercise substituted successfully");
      setData((prev) => ({
        ...prev,
        exercises: updatedExercises,
      }));
      setSelectedExerciseIndex(null);
      setSelectedExerciseName("");
    } catch (error) {
      showConsoleLogs("Error substituting exercise:", error);
    }
  };

  const handleMarkWorkoutComplete = () => {
    showConsoleLogs("DATTADTATD", data)
    const sanitizeSet = ({ repsPlaceholder, weightPlaceholder, ...rest }) =>
      rest;

    const exercises = [];
    const cardio = [];
    data?.exercises?.forEach((exercise) => {
      const formatted = {
        name: exercise.display_name,
        sets: exercise?.setsData?.map(sanitizeSet),
      };

      if (exercise.muscle_group?.includes("cardio")) {
        cardio.push({
          name: formatted?.name,
          duration: formatted?.sets?.[0]?.duration ?? "0",
          isCompleted: formatted?.sets?.[0]?.isCompleted ?? false,
        });
      } else {
        exercises.push({
          ...formatted,
          sets:
            formatted?.sets?.length > 0
              ? formatted?.sets
              : [
                {
                  reps: "",
                  weight: "",
                  isCompleted: false,
                  rest: "",
                  repsPlaceholder: "10",
                  weightPlaceholder: "50",
                  invalidReps: false,
                  invalidWeight: false,
                },
              ],
        });
      }
    });

    const payload = {
      workout_id: data?.id,
      day: new Date().toLocaleDateString("en-US", { weekday: "long" }),
      workout_name: data?.name ?? "",
      exercises,
      cardio,
      created_at: new Date().toISOString(),
      workout_source: "custom",
    };

    handleLogWorkout({
      payload,
    });

    setModalVisible(true);
    setTimeout(() => router.back(), 1000);
  };

  if (updateWorkoutLoading) {
    return (
      <Screen ignoreBottomInsets ignoreTopInsets>
        <CustomView style={styles.innerContainer}>
          <PrimaryHeader showBackButton isShowRightBtn={false} />
          <CustomView
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <CustomLoader size="large" />
          </CustomView>
        </CustomView>
      </Screen>
    );
  }

  return (
    <Screen ignoreBottomInsets ignoreTopInsets>
      <CustomView style={styles.innerContainer}>
        <PrimaryHeader showBackButton isShowRightBtn={false} />
        <CustomView style={styles.daysWrapper}>
          {/* <DaysCalander
                        selectedDate={selectedDate}
                        onDateChange={setSelectedDate}
                        containerStyle={styles.DaysCalanderContainer}
                    > */}
          <CustomView style={styles.innerCalanderContainer}>
            <CustomKeyboardAwareScrollView
              contentContainerStyle={styles.scrollContainer}
            >
              <CustomText style={styles.mainTitle} type="title">
                {data?.name}
              </CustomText>

              {data?.exercises && data?.exercises?.length > 0 && (
                <CustomView style={[styles.row, styles.title]}>
                  <CustomText
                    type="secondaryDefault"
                    fontWeight="semibold"
                    textColor="gray"
                  >
                    Exercises({data?.exercises?.length})
                  </CustomText>
                </CustomView>
              )}

              {data?.exercises && data?.exercises.length > 0 ? (
                data.exercises.map((exercise, exerciseIndex) => (
                  <Animated.View
                    key={`${exercise?.display_name}-${exerciseIndex}`}
                    entering={FadeInUp.delay(exerciseIndex * 100).duration(150)}
                  >
                    {exercise?.muscle_group?.includes("cardio") ? (
                      <CollapsibleCardioCard
                        title={exercise?.display_name}
                        image={{
                          uri: exercise?.gif_urls?.[0],
                        }}
                        exercisesArr={["Cardio"]}
                        initialSets={[]}
                        OnSetCompleted={(data) => {
                          updateExerciseSets(exercise?.display_name, data);
                        }}
                        onPressDetailsBtn={() => {
                          router.push({
                            pathname: screenRoutes.WORKOUT_DETAILS,
                            params: {
                              title: "Warmup",
                              detailsArr: exercise?.detail_instructions
                                ? exercise?.detail_instructions
                                : exercise?.instructions
                                  ? exercise?.instructions
                                  : "",
                              abbreviations: exercise?.abbreviations
                                ? JSON.stringify(exercise?.abbreviations)
                                : undefined,
                              media: exercise?.gif_urls?.[0],
                            },
                          });
                        }}
                      />
                    ) : (
                      <CollapsibleExerciseCard
                        title={exercise?.display_name}
                        image={{
                          uri: exercise?.gif_urls?.[0],
                        }}
                        initialSets={
                          exercise?.setsData?.length > 0
                            ? exercise.setsData
                            : Array.from(
                              { length: exercise?.sets ?? 1 },
                              () => ({
                                reps: "",
                                weight: "",
                                isCompleted: false,
                                rest: "",
                                repsPlaceholder: exercise?.reps || "10",
                                weightPlaceholder: exercise?.weight || "50",
                              })
                            )
                        }
                        progressiveOverloadData={
                          exercise?.progressive_overload_mobile
                        }
                        containerStyle={styles.exerciseCard}
                        onAddSet={(sets) =>
                          updateExerciseSets(exercise?.display_name, sets)
                        }
                        onRemoveSet={(sets) =>
                          updateExerciseSets(exercise?.display_name, sets)
                        }
                        OnSetCompleted={(updatedSet, index) => {
                          setData((prev) => ({
                            ...prev,
                            exercises: prev?.exercises?.map((ex) => {
                              if (ex.display_name !== exercise.display_name)
                                return ex;

                              const currentSets =
                                ex.setsData?.length > 0
                                  ? ex.setsData
                                  : Array.from(
                                    { length: ex.sets ?? 1 },
                                    () => ({
                                      reps: "",
                                      weight: "",
                                      isCompleted: false,
                                      rest: "",
                                      repsPlaceholder: ex?.reps || "10",
                                      weightPlaceholder: ex?.weight || "50",
                                    })
                                  );

                              const updatedSets = currentSets.map((set, i) =>
                                i === index
                                  ? {
                                    ...set,
                                    isCompleted: updatedSet.isCompleted,
                                    reps: updatedSet?.reps,
                                    weight: updatedSet?.weight,
                                  }
                                  : set
                              );

                              return {
                                ...ex,
                                setsData: updatedSets,
                              };
                            }),
                          }));
                        }}
                        isSetDetailsEnabled={false}
                        reps={exercise?.reps}
                        sets={
                          exercise?.setsData?.length > 0
                            ? exercise?.setsData?.length
                            : exercise?.sets
                        }
                        rest={exercise?.rest}
                        showDelete={false}
                        showSubstitution={true}
                        onPressSubstitution={() =>
                          handleSubstitution(
                            exercise.display_name,
                            exerciseIndex
                          )
                        }
                        onPressDetailsBtn={() => {
                          console.log("exercise", JSON.stringify(exercise));
                          router.push({
                            pathname: screenRoutes.WORKOUT_DETAILS,
                            params: {
                              title: exercise.display_name,
                              detailsArr: exercise.detail_instructions,
                              abbreviations: exercise?.abbreviations
                                ? JSON.stringify(exercise?.abbreviations)
                                : undefined,
                              media: exercise?.gif_urls?.[0],
                            },
                          });
                        }}
                      />
                    )}
                  </Animated.View>
                ))
              ) : (
                <EmptyComponent
                  title={data?.workoutName ? "" : "Rest Day"}
                  desc={restDayDesc}
                  containerStyle={styles.emptyContainer}
                  descTextAlignment="left"
                  titleTextAlignment="left"
                  titleStyle={styles.emptyTitle}
                  descStyle={styles.emptyDescStyle}
                />
              )}
            </CustomKeyboardAwareScrollView>
          </CustomView>
        </CustomView>

        {data?.exercises && data?.exercises?.length > 0 && (
          <CustomView style={styles.bottomContainer}>
            <CustomButton
              title={"Mark Completed"}
              onPress={handleMarkWorkoutComplete}
              isLoading={logWorkoutLoading}
            />
          </CustomView>
        )}
      </CustomView>

      {/* Exercise Picker Bottom Sheet for Substitution */}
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
        onSelectExercise={handleExerciseSubstitute}
        onClose={() => {
          bottomSheetRef.current?.dismiss();
          setSelectedExerciseIndex(null);
          setSelectedExerciseName("");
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

export default StartMyWorkout;
