import { WarmUpExercisesType } from "@/api/apiFunctions";
import { ExerciseMediaType } from "@/api/apiTypes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { cloneDeep } from "lodash";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ExerciseSet = {
  reps: string;
  weight: number;
  isCompleted: boolean;
};

export type ProgressiveOverload = {
  has_suggestion: boolean;
  last_performance: {
    weight: number;
    reps: number;
    display: string;
    days_ago: number;
    time_display: string;
  };
  progression_type: "progressive_overload_consistency" | string; 
  confidence: "high" | "medium" | "low" | string; 
  recommendations: {
    primary: {
      action: string;
      weight: number;
      reps: string; 
    };
    alternative: {
      action: string;
      weight: number;
      reps: string;
      can_increase_reps: boolean;
    };
  };
};

type Exercise = {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  duration: string;
  detail_instructions: string[];
  abbreviation?: string | null;
  setsData: ExerciseSet[];
  weightPlaceholder?: string;
  repsPlaceholder?: string;
  media: ExerciseMediaType;
  progressive_overload_mobile: ProgressiveOverload
};

export interface WorkoutDay {
  workoutName: string;
  workoutDuration: string;
  warmup: WarmUpExercisesType;
  exercises: Exercise[];
  cardio: WarmUpExercisesType;
  coolDown: WarmUpExercisesType;
}

export interface MappedWorkoutPlan {
  [day: string]: WorkoutDay;
}

interface WorkoutPlanState {
  workoutId: string | null;
  workoutPlan: MappedWorkoutPlan | null;
  isLoading: boolean;
  error: string | null;
  setWorkoutPlan: (workoutId: string, plan: MappedWorkoutPlan) => void;
  clearWorkoutPlan: () => void;
  addSetToExercise: (day: string, exerciseIndex: number) => void;
  removeSetFromExercise: (day: string, exerciseIndex: number) => void;
  setComplete: (
    day: string,
    exerciseIndex: number,
    setIndex: number,
    reps: string,
    weight: number
  ) => void;
  setSessionComplete: (
    day: string,
    type: "warmup" | "cardio" | "coolDown",
    duration: string,
    isCompleted: boolean
  ) => void;
  resetWorkoutStore: () => void;
}

export const useWorkoutPlan = create<WorkoutPlanState>()(
  persist(
    (set) => ({
      workoutPlan: null,
      isLoading: false,
      error: null,
      workoutId: null,

      // Set the workout plan data from your component
      setWorkoutPlan: (workoutId: string, plan: MappedWorkoutPlan) => {
        set({ workoutId, workoutPlan: plan, error: null });
      },

      // Clear the workout plan
      clearWorkoutPlan: () => {
        set({
          workoutPlan: null,
          isLoading: false,
          error: null,
          workoutId: null,
        });
      },

      addSetToExercise: (day, exerciseIndex) => {
        set((state) => {
          const workoutPlan = cloneDeep(state.workoutPlan); // avoid mutation
          if (!workoutPlan || !workoutPlan[day]) return {};

          const exercise = workoutPlan[day].exercises[exerciseIndex];
          if (!exercise) return {};

          exercise.sets += 1;
          exercise.setsData.push({
            reps: exercise.reps,
            weight: 0,
            isCompleted: false,
          });

          return { workoutPlan };
        });
      },

      removeSetFromExercise: (day, exerciseIndex) => {
        set((state) => {
          const workoutPlan = cloneDeep(state.workoutPlan); // avoid mutation
          if (!workoutPlan || !workoutPlan[day]) return {};

          const exercise = workoutPlan[day].exercises[exerciseIndex];
          if (!exercise || exercise.sets <= 1) return {}; // Prevent empty sets

          exercise.sets -= 1;
          exercise.setsData.pop(); // remove last set

          return { workoutPlan };
        });
      },

      setComplete: (day, exerciseIndex, setIndex, reps, weight) => {
        set((state) => {
          const workoutPlan = cloneDeep(state.workoutPlan);
          if (!workoutPlan || !workoutPlan[day]) return {};

          const exercise = workoutPlan[day].exercises[exerciseIndex];
          if (!exercise || !exercise.setsData[setIndex]) return {};

          const targetSet = exercise.setsData[setIndex];

          // Toggle `isCompleted` if it's already true
          const isCompleted = targetSet.isCompleted ? false : true;

          // Update the values
          exercise.setsData[setIndex] = {
            reps,
            weight,
            isCompleted,
          };

          return { workoutPlan };
        });
      },

      setSessionComplete: (
        day: string,
        type: "warmup" | "cardio" | "coolDown",
        duration: string,
        isCompleted: boolean
      ) => {
        console.log("CHeck--<", day, type, duration, isCompleted);
        set((state) => {
          const workoutPlan = cloneDeep(state.workoutPlan);
          if (!workoutPlan || !workoutPlan[day]) return {};

          const session = workoutPlan[day][type];
          if (!session) return {};

          workoutPlan[day][type] = {
            ...session,
            duration,
            isCompleted,
          };
          console.log("session", day, workoutPlan, session);

          return { workoutPlan };
        });
      },
      resetWorkoutStore: () => {
        set({
          workoutId: null,
          workoutPlan: null,
          isLoading: false,
          error: null,
        });

        AsyncStorage.removeItem("workout-plan-storage");
      },
    }),
    {
      name: "workout-plan-storage",
      storage: createJSONStorage(() => AsyncStorage),
      // partialize: (state) => ({ workoutPlan: state.workoutPlan }),
    }
  )
);
