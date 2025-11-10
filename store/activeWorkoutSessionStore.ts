import AsyncStorage from "@react-native-async-storage/async-storage";
import _ from "lodash";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { WorkoutDay } from "./workoutPlan"; // Assuming WorkoutDay is exported from workoutPlan.ts

interface ActiveSessionState {
    /** A map of sessions, keyed by an ISO date string (e.g., "2025-10-15"). */
    sessions: { [date: string]: WorkoutDay };

    /** Replaces the entire workout state for a specific date. */
    updateSession: (date: string, workoutData: WorkoutDay) => void;

    /**
     * Checks if a session for a given date exists. If not, it creates a new one
     * from the provided template. This is used for creating fresh, non-historical workouts.
     */
    ensureSessionExists: (date: string, template: WorkoutDay | undefined) => void;

    /** Clears a session from the store after it has been successfully logged. */
    clearSession: (date: string) => void;
}

export const useActiveWorkoutSessionStore = create<ActiveSessionState>()(
    persist(
        (set, get) => ({
            sessions: {},

            updateSession: (date, workoutData) => {
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [date]: workoutData,
                    },
                }));
            },

            ensureSessionExists: (date, template) => {
                if (!template) {
                    return; // Cannot create a session without a template.
                }

                const existingSession = get().sessions[date];

                // If a session already exists, our job here is done.
                if (existingSession) {
                    return;
                }

                // If no session exists, create a new one from the template and save it.
                const newSession = _.cloneDeep(template);
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [date]: newSession,
                    },
                }));
            },

            clearSession: (date) => {
                set((state) => {
                    const newSessions = { ...state.sessions };
                    delete newSessions[date];
                    return { sessions: newSessions };
                });
            },
            resetSessions: async () => {
                // Clear in-memory state
                set({ sessions: {} });

                // Clear persisted storage
                await AsyncStorage.removeItem("active-workout-session-storage");
            },
        }),
        {
            name: "active-workout-session-storage",
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);