import { LoggedWorkoutPlanResponse } from "@/api/apiFunctions";
import { formatToDateOnly } from "@/utils/dateUtils";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LoggedWorkoutState {
  loggedWorkouts: Record<string, LoggedWorkoutPlanResponse>; // keyed by date string
  setLoggedWorkout: (date: string, workout: LoggedWorkoutPlanResponse) => void;
  clearLoggedWorkoutPlan: () => void;
}

export const useLoggedWorkoutStore = create<LoggedWorkoutState>()(
  persist(
    (set) => ({
      loggedWorkouts: {},
      setLoggedWorkout: (date, workout) => {
        set((state) => ({
          loggedWorkouts: {
            ...state.loggedWorkouts,
            [formatToDateOnly(date)]: workout,
          },
        }));
      },
      clearLoggedWorkoutPlan: () => {
        set({
          loggedWorkouts: {},
        });
      },
    }),
    {
      name: "logged-workout-storage",
    }
  )
);
