import {
  _getWeightGraphData,
  _isWeeklyCheckpointSubmitted,
  getAchievedGoalApi,
  getCaloricDetailApi,
  getFoodHistoryApi,
  // getLoggedWorkoutDetailsApi,
  getWorkoutDetailsApi,
  getWorkoutDetailsWithProgressionApi,
  LoggedWorkoutPlanResponse
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { mapWorkoutPlan } from "@/constants/workoutUtils";
import { useAuth } from "@/store/auth";
import { useLoggedWorkoutStore } from "@/store/loggedWorkoutPlanStore";
import { useWeeklyCheckinStore } from "@/store/weeklyCheckIn";
import { useWorkoutPlan } from "@/store/workoutPlan";
import { formatToDateOnly, getCustomMonthRanges } from "@/utils/dateUtils";
import { showConsoleLogs } from "@/utils/globalUtils";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useEffect, useState } from "react";
const {
  setWeeklyCheckinCompleteStatus,
  setWeeklyChecklistId,
  setIsWeeklyCheckinCardCrossed,
} = useWeeklyCheckinStore.getState();
const { last3Months } = getCustomMonthRanges();
export const useAppRouter = () => {
  console.log("Axha ggg--")
  const queryClient = useQueryClient();
  const { isAuthenticated, isOnboardingComplete } = useAuth((state) => state);
  const { setWorkoutPlan, workoutPlan } = useWorkoutPlan((state) => state);
  const [workoutId, setWorkoutId] = useState<string | null>(null);

  const { data: workoutDetails, isLoading: workoutLoading } =
    useQuery({
      queryKey: [apiKeys.WORKOUT_DETAILS],
      queryFn: getWorkoutDetailsApi,
      // staleTime: 1000 * 60 * 60 * 24, // 24 hours in milliseconds
      enabled: isAuthenticated && isOnboardingComplete,
    });
  const { data: workoutDetailsData, isLoading: workoutDetailsLoading } = useQuery({
    queryKey: [apiKeys.WORKOUT_DETAILS_WITH_PROGRESSION, workoutDetails?.id],
    queryFn: () => getWorkoutDetailsWithProgressionApi(workoutDetails?.id!),
    enabled: !!workoutDetails?.id
  });
  useEffect(() => {
    if (isAuthenticated && isOnboardingComplete) {
      queryClient.prefetchQuery({
        queryKey: [apiKeys.CALORIC_DETAILS],
        queryFn: getCaloricDetailApi,
        // staleTime: 1000 * 60 * 5,
      });

      queryClient.prefetchQuery({
        queryKey: [apiKeys.ACHIEVED_GOALS],
        queryFn: () => getAchievedGoalApi(format(new Date(), "yyyy-MM-dd")),
        // staleTime: 1000 * 60 * 5,
      });

      queryClient.prefetchQuery({
        queryKey: [apiKeys.FOOD_HISTORY_LIST, format(new Date(), "yyyy-MM-dd")],
        queryFn: () => getFoodHistoryApi(format(new Date(), "yyyy-MM-dd")),
        // staleTime: 1000 * 60 * 5,
      });

      queryClient.prefetchQuery({
        queryKey: [
          apiKeys.UPDATE_CURRENT_WEIGHT,
          last3Months.startDate,
          last3Months.endDate,
        ],
        queryFn: () =>
          _getWeightGraphData({
            startDate: last3Months.startDate,
            endDate: last3Months.endDate,
          }),
        // staleTime: 1000 * 60 * 5,
      });
    }
  }, [isAuthenticated, isOnboardingComplete]);


  const hydrateLoggedWorkoutStore = (data: LoggedWorkoutPlanResponse[]) => {
    const setWorkout = useLoggedWorkoutStore.getState().setLoggedWorkout;
    data.forEach((entry) => {
      const dateKey = formatToDateOnly(entry.created_at);
      setWorkout(dateKey, entry);
    });
  };

  const {
    data: weeklyCheckInAnswers,
    isLoading: isWeeklyCheckInCompleteLoading,
  } = useQuery({
    queryKey: [apiKeys.IS_WEEKLY_CHECKIN_COMPLETE],
    queryFn: _isWeeklyCheckpointSubmitted,
    enabled: isAuthenticated && isOnboardingComplete,
  });

  useEffect(() => {
    if (weeklyCheckInAnswers?.is_completed) {
      setWeeklyCheckinCompleteStatus(
        weeklyCheckInAnswers?.is_completed,
        weeklyCheckInAnswers.weekly_checklist_submit
      );
      setWeeklyChecklistId(weeklyCheckInAnswers.weekly_checklist_id);
      setIsWeeklyCheckinCardCrossed(weeklyCheckInAnswers?.is_cross);
    }
  }, [weeklyCheckInAnswers?.is_completed]);

  useEffect(() => {
    if (workoutDetailsData) {
      const { workoutId, mappedData } = mapWorkoutPlan(workoutDetailsData);
      setWorkoutId(workoutId);
      showConsoleLogs("PLANNNNNNNNN--------Finallly",);
      setWorkoutPlan(workoutId, mappedData);
    }
  }, [workoutDetailsData]);

  // useEffect(() => {
  //   if (workoutLoggedData) {
  //     hydrateLoggedWorkoutStore(workoutLoggedData);
  //   }
  // }, [workoutLoggedData]);

  return {
    isLoading: workoutDetailsLoading || isWeeklyCheckInCompleteLoading,
  };
};
