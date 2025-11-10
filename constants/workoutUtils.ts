import { WarmUpExercisesType, WorkoutPlanResponse } from "@/api/apiFunctions";
import { Exercise } from "@/api/apiTypes";
import { MappedWorkoutPlan } from "@/store/workoutPlan";

function transformExercisesWithSets(exercises: Exercise[]) {
    return exercises.map((exercise) => {
        const setsData = Array.from({ length: exercise.sets }, () => ({
            reps: "",
            weight: "",
            isCompleted: false,
            rest: exercise.rest, // Uncomment if needed per set
            weightPlaceholder: "10",
            repsPlaceholder: exercise.reps,
        }));

        return {
            ...exercise,
            setsData,
        };
    });
}

function transformWarmupExercises(param: WarmUpExercisesType) {
    return {
        ...param,
        isCompleted: false,
        weightPlaceholder: 10,
    };
}

export function mapWorkoutPlan(originalData: WorkoutPlanResponse): {
    workoutId: string;
    mappedData: MappedWorkoutPlan;
} {
    const mappedData: MappedWorkoutPlan = {};
    originalData?.workoutPlan?.workoutSchedule?.forEach((daySchedule) => {
        mappedData[daySchedule.day] = {
            workoutDuration: originalData.workoutPlan.duration,
            workoutName: daySchedule.focus,
            warmup: transformWarmupExercises(daySchedule.warmup),
            exercises: transformExercisesWithSets(
                daySchedule.strengthTraining.exercises
            ),
            cardio: transformWarmupExercises(daySchedule.cardio),
            coolDown: transformWarmupExercises(daySchedule.coolDown),
        };
    });

    return { workoutId: originalData._id, mappedData };
}