import { Exercise } from "@/api/apiTypes";
import { CustomScrollView } from "@/components/custom-scroll-view/CustomScrollView";
import LogExerciseDetailCard from "@/components/log-exercise-detail-card/LogExerciseDetailCard";
import PrimaryHeader from "@/components/primary-header/PrimaryHeader";
import { Screen } from "@/components/screen/Screen";
import { useThemedStyle } from "@/theme";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { styleProvider } from "./LogExerciseDetail.styles";

const LogExerciseDetail = () => {
  const styles = useThemedStyle(styleProvider);

  const { exercisesData, workoutName } = useLocalSearchParams<{
    exercisesData: string;
    workoutName: string;
  }>();
  const exercisesArr = JSON.parse(exercisesData) as Exercise[];

  const formattedExercises = exercisesArr
    .map((exercise) => {
      const completedSets = exercise.sets
        // ?.filter((set) => set.isCompleted)
        ?.map((set, index) => ({
          set: index + 1,
          reps: set.reps,
          weight: set.weight ? `${set.weight} lbs` : "0 lbs",
          status: set.isCompleted ? "Done" : "Missed",
        }));

      if (!completedSets.length) return null; // Skip exercises with no completed sets

      return {
        title: exercise.name,
        bodyPart: workoutName, // Replace with actual body part if available
        data: completedSets,
      };
    })
    .filter(Boolean);

  return (
    <Screen screenWithDefaultHorizontalPadding ignoreBottomInsets>
      <PrimaryHeader title={workoutName} isShowRightBtn={false} />

      <CustomScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.contentContainer}
      >
        {formattedExercises.map((item) => (
          <LogExerciseDetailCard
            key={item?.title}
            title={item?.title ?? ""}
            bodyPart={item?.bodyPart ?? ""}
            data={item?.data}
          />
        ))}
      </CustomScrollView>
    </Screen>
  );
};

export default LogExerciseDetail;
