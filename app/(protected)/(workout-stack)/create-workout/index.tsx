import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Screen } from "@/components/screen/Screen";
import { CustomView } from "@/components/custom-view/CustomView";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { CustomText } from "@/components/custom-text/CustomText";
import CustomButton from "@/components/custom-button/CustomButton";
import { ss, useThemedStyle } from "@/theme";
import { styleProvider } from "./workoutCreation.styles";
import ExerciseCard from "@/components/exercise-card/ExerciseCard";
import IconButton from "@/components/icon-button/IconButton";
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import CustomTextInput from "@/components/custom-text-input/CustomTextInput";
import { Card } from "@/components/card/Card";
import DraggableFlatList, {
  RenderItemParams,
  OpacityDecorator,
} from "react-native-draggable-flatlist";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SVG } from "@/assets/svg/RootSVG";
import FilterChips from "@/components/filter-chips/FilterChips";
import Checkbox from "expo-checkbox";
import { CollapsibleExerciseCard } from "@/components/collapsible-exercise-card/CollapsibleExerciseCard";
import { showErrorToast, showSuccessToast } from "@/utils/toastUtils";
import { useWorkoutCreation } from "./useWorkoutCreation";
import { router, useLocalSearchParams } from "expo-router";
import { showConsoleLogs } from "@/utils/globalUtils";
import { screenRoutes } from "@/constants/screenRoutes";
import { useAuth } from "@/store/auth";
import { CustomLoader } from "@/components/custom-laoder/CustomLoader";
import { CollapsibleCardioCard } from "@/components/collapsible-cardio-card/CollapsibleCardioCard";
import EditExerciseCard from "@/components/edit-exercise-card/EditExerciseCard";
import { CustomSwipeableItem } from "@/components/custom-swipeable-list/CustomSwipeableItem";

type Exercise = {
  id: string;
  display_name: string;
  gif_urls?: {
    "180p": string;
    "360p": string;
    "720p": string;
    "1080p": string;
  };
  muscle_groups?: string[];
  sets?: string;
  reps?: string;
  rest?: string;
  weight?: string;
  setsData?: any[];
};

const FILTER_CHIPS = [
  { id: "all", label: "All" },
  { id: "legs", label: "Legs" },
  { id: "chest", label: "Chest" },
  { id: "cardio", label: "Cardio" },
  { id: "back", label: "Back" },
  { id: "biceps", label: "Biceps" },
  { id: "shoulders", label: "Shoulders" },
  { id: "triceps", label: "Triceps" },
  { id: "abs", label: "Abs" },
  { id: "forearms", label: "Forearms" },
  { id: "traps", label: "Traps" },
];

export default function WorkoutCreationScreen() {
  const styles = useThemedStyle(styleProvider);
  const { isEditing, id } = useLocalSearchParams();

  const [workoutName, setWorkoutName] = useState("");
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [workoutNow, setWorkoutNow] = useState(false);
  const [localQuery, setLocalQuery] = useState("");

  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const searchInputRef = useRef<any>(null);
  const snapPoints = useMemo(() => ["75%"], []);


  // NOTE: useWorkoutCreation internally manages debounced search (query + setQuery)
  const {
    exerciseList,
    exerciseListLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    createWorkout,
    updateWorkout,
    createWorkoutLoading,
    updateWorkoutLoading,
    workoutDetails,
    workoutDetailsLoading,
    setQuery,
  } = useWorkoutCreation(selectedFilter === "all" ? undefined : selectedFilter, workoutNow);

  useEffect(() => {
    if (isEditing && workoutDetails) {
      setWorkoutName(workoutDetails.workout_name || "");
      const formattedExercises: Exercise[] = (workoutDetails.exercises || []).map((ex: any, index) => ({
        id: ex.exercise_id || ex.id || index,
        display_name: ex.display_name,
        gif_urls: ex.gif_urls?.[0] ? {
          "720p": ex.gif_urls[0],
        } : {},
        muscle_groups: ex.muscle_group || [],
        sets: ex.sets?.toString(),
        reps: ex.reps?.toString(),
        rest: ex.rest,
        weight: ex.weight,
      }));

      setSelectedExercises(formattedExercises);
    }
  }, [isEditing, workoutDetails]);

  const openExercisePicker = useCallback(() => {
    if (searchInputRef.current && localQuery) {
      searchInputRef.current.value = localQuery;
    }
    bottomSheetRef.current?.present();
  }, [localQuery]);

  const closeExercisePicker = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const renderBackdrop = useCallback(
    (props: BottomSheetDefaultBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.4}
        pressBehavior="close"
        enableTouchThrough={false}
        style={{ backgroundColor: "rgba(0,0,0,0.5)", transitionDuration: '150ms' }}
      />
    ),
    []
  );

  const addExercise = useCallback(
    (exercise: Exercise) => {
      setSelectedExercises((prev) => {
        if (prev.find((e) => e.id === exercise.id)) return prev;
        return [
          ...prev,
          {
            ...exercise,
            sets: "",
            reps: "",
            rest: "",
            weight: "",
            setsData: [],
          },
        ];
      });
      closeExercisePicker();
    },
    [closeExercisePicker]
  );

  const removeExercise = useCallback((id: string) => {
    setSelectedExercises((prev) => prev.filter((e) => e.id !== id));
  }, []);
  const updateExerciseSets = useCallback((exerciseId: string, newSets: any) => {
    setSelectedExercises((prev) =>
      prev.map((ex) => {
        if (ex.id !== exerciseId) return ex;
  
        // Always normalize newSets to an array
        const normalizedSets = Array.isArray(newSets) ? newSets : [newSets];
  
        return { ...ex, setsData: normalizedSets };
      })
    );
  }, []);

  const handleSaveWorkout = useCallback(async () => {
    if (!workoutName.trim()) {
      showErrorToast("Please enter a workout name");
      return;
    }

    if (selectedExercises.length === 0) {
      showErrorToast("Please add at least one exercise");
      return;
    }

    try {
      if (isEditing) {
        const { userId } = useAuth.getState();
        const updatePayload = {
          user_id: userId,
          workout_name: workoutName,
          exercises: selectedExercises.map((ex) => ({
            exercise_id: ex.id,
            display_name: ex.display_name,
            gif_urls: ex.gif_urls?.["720p"] ? [ex.gif_urls["720p"]] : [],
            muscle_group: ex.muscle_groups || [],
          })),
        };

        const response = await updateWorkout({ workoutId: id, payload: updatePayload });
        console.log("Workout updated:", response);
        showSuccessToast("Workout updated successfully!");
      } else {
        const exercises = selectedExercises.map((ex) => ({
          exercise_id: ex.id,
          display_name: ex.display_name,
          gif_urls: ex.gif_urls?.["720p"] ? [ex.gif_urls["720p"]] : [],
          muscle_group: ex.muscle_groups || [],
          sets: ex?.setsData?.length > 0 ? ex.setsData.length : 1,
          setsData: ex.setsData || [],
        }));

        const payload = {
          workout_name: workoutName,
          exercises,
        };
        const response = await createWorkout(payload);
        console.log("Workout created:", response);
        showSuccessToast("Workout created successfully!");
      }

      setWorkoutName("");
      setSelectedExercises([]);
      setWorkoutNow(false);
      router.back();
    } catch (error) {
      console.error("Error saving workout:", error);
      showErrorToast(
        isEditing
          ? "Failed to update workout. Please try again."
          : "Failed to create workout. Please try again."
      );
    }
  }, [workoutName, selectedExercises, createWorkout, updateWorkout, isEditing, id]);

  const renderDraggableItem = useCallback(
    ({ item, drag, isActive }: RenderItemParams<Exercise>) => {
      const imageUri = item.gif_urls?.["720p"];
      const isCardio = item.muscle_groups?.includes("cardio");

      console.log("create workout exercise item", item)

      return (
        <OpacityDecorator>
          {isEditing ? (
            <EditExerciseCard
              title={item.display_name}
              image={{ uri: imageUri }}
              sets={item.sets}
              reps={item.reps}
              rest={item.rest}
              weight={item.weight}
              onDragStart={drag}
              onDeletePress={() => removeExercise(item.id)}
            />
          ) : (
            <CustomSwipeableItem
              onPressDelete={() => removeExercise(item.id)}
              containerStyle={styles.deleteContainer}
            >
              <Card innerContainerStyle={styles.exerciseCard} removeShadow>
                <CustomView row centerContentVertically>
                  <TouchableOpacity
                    onLongPress={drag}
                    disabled={isActive}
                    style={{ padding: 8, marginRight: 4 }}
                  >
                    <SVG.DragIcon />
                  </TouchableOpacity>

                  <CustomView style={{ flex: 1 }}>
                    {isCardio ? (
                      <CollapsibleCardioCard
                        image={{ uri: imageUri }}
                        title={item.display_name}
                        exercisesArr={["Cardio"]}
                        initialSets={[
                          {
                            duration: item?.setsData[0]?.duration,
                            isCompleted:
                              item?.setsData[0]?.isCompleted ?? false,
                          },
                        ]}
                        OnSetCompleted={(data) => {
                          updateExerciseSets(item.id, data);
                        }}
                        onPressDetailsBtn={() => {
                          router.push({
                            pathname: screenRoutes.WORKOUT_DETAILS,
                            params: {
                              title: item.display_name,
                              detailsArr: item.detail_instructions,
                              media: imageUri,
                            },
                          });
                        }}
                      />
                    ) : (
                      <CollapsibleExerciseCard
                        image={{ uri: imageUri }}
                        title={item.display_name}
                        reps={item.reps || ""}
                        sets={
                          `${
                            item?.setsData?.length > 0
                              ? item?.setsData?.length
                              : 1
                          }` || "1"
                        }
                        rest={item.rest || ""}
                        initialSets={
                          item?.setsData?.length > 0
                            ? item?.setsData
                            : [
                                {
                                  reps: "",
                                  weight: "",
                                  isCompleted: false,
                                  rest: "",
                                  repsPlaceholder: item.reps || "10",
                                  weightPlaceholder: item.weight || "50",
                                },
                              ]
                        }
                        onAddSet={(sets) => updateExerciseSets(item.id, sets)}
                        onRemoveSet={(sets) =>
                          updateExerciseSets(item.id, sets)
                        }
                        OnSetCompleted={(updatedSet, index) => {
                          // get current exercise’s sets
                          const currentSets =
                            item.setsData?.length > 0
                              ? item.setsData
                              : [
                                  {
                                    reps: "",
                                    weight: "",
                                    isCompleted: false,
                                    rest: "",
                                    repsPlaceholder: item.reps || "10",
                                    weightPlaceholder: item.weight || "50",
                                  },
                                ];

                          // toggle the completion state of the selected set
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

                          // persist the change to the parent state
                          updateExerciseSets(item.id, updatedSets);
                        }}
                        isSetDetailsEnabled={false}
                        setInputTextStyle={{ width: ss(70) }}
                        onPressDetailsBtn={() => {
                          router.push({
                            pathname: screenRoutes.WORKOUT_DETAILS,
                            params: {
                              title: item.display_name,
                              detailsArr: item.detail_instructions,
                              media: imageUri,
                            },
                          });
                        }}
                      />
                    )}
                  </CustomView>
                </CustomView>
              </Card>
            </CustomSwipeableItem>
          )}
        </OpacityDecorator>
      );
    },
    [removeExercise, updateExerciseSets, styles, isEditing]
  );

  const formatMuscleGroups = useCallback((muscleGroups?: string[]) => {
    if (!muscleGroups || muscleGroups.length === 0) return "General";
    return muscleGroups
      .map((group) =>
        group
          .split("_")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")
      )
      .join(", ");
  }, []);

  const handleLoadMore = useCallback(() => {
    if (
      hasNextPage &&
      !isFetchingNextPage &&
      !exerciseListLoading &&
      exerciseList.length > 0
    ) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, exerciseListLoading, exerciseList.length, fetchNextPage]);

  const handleSearchChange = useCallback(
    (text: string) => {
      setLocalQuery(text);
      setQuery(text);
    },
    [setQuery]
  );

  const renderExerciseItem = useCallback(
    ({ item }: { item: Exercise }) => {
      const imageUri = item.gif_urls?.["180p"];
      return (
        <TouchableOpacity onPress={() => addExercise(item)} activeOpacity={0.7}>
          <CustomView style={styles.selectItem}>
            <ExerciseCard
              title={item.display_name}
              subtitle={formatMuscleGroups(item.muscle_groups)}
              image={{ uri: imageUri }}
              exerciseInfoArr={[]}
            />
          </CustomView>
        </TouchableOpacity>
      );
    },
    [addExercise, formatMuscleGroups, styles.selectItem]
  );

  const keyExtractor = useCallback((item: Exercise, index) => item.id ?? index, []);

  const ListFooterComponent = useCallback(() => {
    if (isFetchingNextPage) {
      return (
        <CustomView style={{ padding: 20, alignItems: "center" }}>
          <ActivityIndicator size="large" color="#007AFF" />
        </CustomView>
      );
    }
    return null;
  }, [isFetchingNextPage]);

  const DraggableListFooter = useCallback(
    () => (
      <CustomButton
        title="Add Exercise"
        iconName="plus"
        type="lightBG"
        onPress={openExercisePicker}
        containerStyle={styles.addExerciseDashed}
        textType="secondaryDefault"
      />
    ),
    [openExercisePicker, styles.addExerciseDashed]
  );

  const isLoading = createWorkoutLoading || updateWorkoutLoading;

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <CustomView style={styles.container}>
          <PrimaryHeader
            title={isEditing ? "Edit Workout" : "Create Workout"}
            isShowRightBtn={false}
          />

          <CustomView style={styles.mainContent}>
            <CustomText type="secondaryDefault" style={styles.label}>
              Workout Name
            </CustomText>
            <CustomTextInput
              placeholder="e.g., Upper Body Strength"
              value={workoutName}
              onChangeText={setWorkoutName}
            />

            {selectedExercises.length === 0 ? (
              <CustomView flex style={styles.emptyState}>
                <CustomView style={styles.addIconContainer}>
                  <IconButton
                    size={40}
                    icon="plus"
                    onPress={openExercisePicker}
                    color="#676767"
                  />
                </CustomView>
                <CustomText
                  type="subtitle"
                  fontWeight="semibold"
                  textAlignment="center"
                >
                  No exercises yet
                </CustomText>
                <CustomText
                  type="medium"
                  textColor="gray"
                  textAlignment="center"
                >
                  Add exercises to build your workout
                </CustomText>
                <CustomButton
                  title="Add Exercise"
                  iconName="plus"
                  onPress={openExercisePicker}
                  containerStyle={styles.addBtn}
                  textType="extraSmall"
                  iconStyle={styles.addBtnIcon}
                />
              </CustomView>
            ) : (
              <GestureHandlerRootView style={{ flex: 1 }}>
                <DraggableFlatList
                  data={selectedExercises}
                  renderItem={renderDraggableItem}
                  keyExtractor={keyExtractor}
                  onDragEnd={({ data }) => setSelectedExercises(data)}
                  contentContainerStyle={styles.draggableListContent}
                  ListFooterComponent={DraggableListFooter}
                  showsVerticalScrollIndicator={false}
                />
              </GestureHandlerRootView>
            )}
          </CustomView>

          {selectedExercises.length > 0 && (
            <CustomView style={styles.footerContainer}>
              {!isEditing && (
                <CustomView
                  row
                  centerContentVertically
                  style={styles.workoutNowCheckbox}
                >
                  <Checkbox value={workoutNow} onValueChange={setWorkoutNow} />
                  <CustomText type="medium" style={{ marginLeft: 8 }}>
                    Workout Now - Track your progress as you create.
                  </CustomText>
                </CustomView>
              )}

              <CustomButton
                title={isEditing ? "Update Workout" : "Save Workout"}
                onPress={handleSaveWorkout}
                containerStyle={styles.saveButton}
                textType="secondaryDefault"
                isLoading={isLoading}
                disabled={isLoading}
              />
            </CustomView>
          )}
        </CustomView>

        <BottomSheetModal
          ref={bottomSheetRef}
          snapPoints={snapPoints}
          index={0}
          backdropComponent={renderBackdrop}
          enableDismissOnClose
          enablePanDownToClose
          keyboardBehavior="interactive"
          keyboardBlurBehavior="restore"
        >
          <BottomSheetFlatList
            data={exerciseList}
            keyExtractor={keyExtractor}
            renderItem={renderExerciseItem}
            contentContainerStyle={{ paddingBottom: 24, paddingHorizontal: 24 }}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.2}
            ListHeaderComponent={
              <>
                {/* Header */}
                <CustomView row style={styles.sheetHeader}>
                  <CustomView style={{ flex: 1 }}>
                    <CustomText
                      type="title"
                      fontWeight="bold"
                      style={styles.sheetTitle}
                    >
                      Select Exercises
                    </CustomText>
                    <CustomText
                      type="medium"
                      textColor="gray"
                      style={styles.sheetSubtitle}
                    >
                      Choose exercises for your workout
                    </CustomText>
                  </CustomView>
                  <IconButton icon="x" onPress={closeExercisePicker} />
                </CustomView>

                {/* Search Bar */}
                <CustomView style={styles.innerWrapper}>
                  <IconButton icon="search" />
                  <BottomSheetTextInput
                    ref={searchInputRef}
                    placeholder="Search exercises..."
                    defaultValue={localQuery}
                    onChangeText={handleSearchChange}
                    style={styles.searchInput}
                  />
                </CustomView>

                {/* Filter Chips */}
                <FilterChips
                  chips={FILTER_CHIPS}
                  selectedChipId={selectedFilter}
                  onSelectChip={setSelectedFilter}
                  containerStyle={styles.filterChipsContainer}
                />

                {/* Loading / Empty States */}
                {exerciseListLoading ? (
                  <CustomView style={{ padding: 20, alignItems: "center" }}>
                    <ActivityIndicator size="large" color="#007AFF" />
                    <CustomText
                      type="medium"
                      textColor="gray"
                      style={{ marginTop: 12 }}
                    >
                      Loading exercises...
                    </CustomText>
                  </CustomView>
                ) : exerciseList.length === 0 ? (
                  <CustomView style={{ padding: 20, alignItems: "center" }}>
                    <CustomText type="medium" textColor="gray">
                      No exercises found
                    </CustomText>
                  </CustomView>
                ) : null}
              </>
            }
            ListFooterComponent={ListFooterComponent}
          />
        </BottomSheetModal>
        {workoutDetailsLoading && <CustomLoader fullScreen size="large" />}
      </KeyboardAvoidingView>
    </Screen>
  );
}
