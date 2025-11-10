import React, { forwardRef, useCallback, useMemo, useRef } from "react";
import {
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";
import { BottomSheetDefaultBackdropProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types";
import { CustomView } from "@/components/custom-view/CustomView";
import { CustomText } from "@/components/custom-text/CustomText";
import IconButton from "@/components/icon-button/IconButton";
import ExerciseCard from "@/components/exercise-card/ExerciseCard";
import FilterChips from "@/components/filter-chips/FilterChips";
import { useThemedStyle } from "@/theme";
import { styleProvider } from "./exercisePickerBottomSheet.styles";

type Exercise = {
  id: string;
  display_name: string;
  gif_urls?: { [key: string]: string };
  muscle_groups?: string[];
};

type Props = {
  exerciseList: Exercise[];
  exerciseListLoading: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  localQuery: string;
  setLocalQuery: (val: string) => void;
  selectedFilter: string;
  setSelectedFilter: (id: string) => void;
  onSelectExercise: (exercise: Exercise) => void;
  onClose?: () => void;
};

export const ExercisePickerBottomSheet = forwardRef<BottomSheetModal, Props>(
  (
    {
      exerciseList,
      exerciseListLoading,
      hasNextPage,
      isFetchingNextPage,
      fetchNextPage,
      localQuery,
      setLocalQuery,
      selectedFilter,
      setSelectedFilter,
      onSelectExercise,
      onClose,
    },
    ref
  ) => {
    const styles = useThemedStyle(styleProvider);
    const searchInputRef = useRef<any>(null);
    const snapPoints = useMemo(() => ["75%"], []);

    const renderBackdrop = useCallback(
      (props: BottomSheetDefaultBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.4}
          pressBehavior="close"
          enableTouchThrough={false}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        />
      ),
      []
    );

    const handleSearchChange = useCallback(
      (text: string) => {
        setLocalQuery(text);
      },
      [setLocalQuery]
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

    const keyExtractor = useCallback(
      (item: Exercise, index) => item.id ?? index.toString(),
      []
    );

    const renderExerciseItem = useCallback(
      ({ item }: { item: Exercise }) => {
        const imageUri = item.gif_urls?.["180p"];
        return (
          <TouchableOpacity
            onPress={() => onSelectExercise(item)}
            activeOpacity={0.7}
          >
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
      [onSelectExercise, formatMuscleGroups, styles.selectItem]
    );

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

    return (
      <BottomSheetModal
        ref={ref}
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
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.2}
          contentContainerStyle={{
            paddingBottom: 24,
            paddingHorizontal: 24,
          }}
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
                <IconButton icon="x" onPress={onClose} />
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
                chips={[
                  { id: "all", label: "All" },
                  { id: "legs", label: "Legs" },
                  { id: "chest", label: "Chest" },
                //   { id: "cardio", label: "Cardio" },
                  { id: "back", label: "Back" },
                  { id: "biceps", label: "Biceps" },
                  { id: "shoulders", label: "Shoulders" },
                  { id: "triceps", label: "Triceps" },
                  { id: "abs", label: "Abs" },
                  { id: "forearms", label: "Forearms" },
                  { id: "traps", label: "Traps" },
                ]}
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
    );
  }
);

ExercisePickerBottomSheet.displayName = "ExercisePickerBottomSheet";
