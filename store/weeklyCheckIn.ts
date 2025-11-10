import { create } from "zustand";

interface WeeklyCheckInType {
  isCompleted: boolean;
  isCrossed: boolean;
  weeklyCheckinAnswers: Record<string, string | string[]>;
  weeklyChecklistId?: string;
  setWeeklyCheckinCompleteStatus: (
    isCompleted: boolean,
    weeklyCheckinAnswers: Record<string, string | string[]>
  ) => void;
  setWeeklyChecklistId: (weeklyChecklistId?: string) => void;
  setIsWeeklyCheckinCardCrossed: (isCrossed: boolean) => void;
  clearWeeklyCheckin: () => void; // <-- Add this line
}

export const useWeeklyCheckinStore = create<WeeklyCheckInType>((set) => ({
  isCompleted: false,
  isCrossed: false,
  weeklyCheckinAnswers: {},
  weeklyChecklistId: undefined,
  setWeeklyCheckinCompleteStatus: (isCompleted, weeklyCheckinAnswers) =>
    set(() => ({
      isCompleted,
      weeklyCheckinAnswers,
    })),
  setWeeklyChecklistId: (weeklyChecklistId) =>
    set(() => ({
      weeklyChecklistId,
    })),
  setIsWeeklyCheckinCardCrossed: (isCrossed) =>
    set(() => ({
      isCrossed,
    })),
  clearWeeklyCheckin: () =>
    set(() => ({
      isCompleted: false,
      isCrossed: false,
      weeklyCheckinAnswers: {},
      weeklyChecklistId: undefined,
    })),
}));
