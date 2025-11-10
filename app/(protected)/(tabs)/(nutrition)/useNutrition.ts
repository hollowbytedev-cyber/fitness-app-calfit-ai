import {
  deleteFoodConsumptionApi,
  getAchievedGoalApi,
  getCaloricDetailApi,
  getFoodHistoryApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useAuth } from "@/store/auth";
import { formatToDateOnly } from "@/utils/dateUtils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useNutrition = (date: string) => {
  const { isAuthenticated, isOnboardingComplete } = useAuth.getState();

  const queryClient = useQueryClient();

  const { data, isLoading, refetch } = useQuery({
    queryKey: [apiKeys.CALORIC_DETAILS],
    queryFn: getCaloricDetailApi,
    staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
    enabled: isAuthenticated && isOnboardingComplete,
  });

  const {
    data: achievedGoalData,
    isLoading: achievedGoalLoading,
    refetch: refetchAchievedGoals,
  } = useQuery({
    queryKey: [apiKeys.ACHIEVED_GOALS, date],
    queryFn: () => getAchievedGoalApi(formatToDateOnly(date)),
    enabled: isAuthenticated && isOnboardingComplete,
    // staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
  });

  // const { data: weeklyIntakeData, isLoading: weeklyIntakeLoading } = useQuery({
  //   queryKey: [apiKeys.WEEKLY_INTAKE_CALORIES],
  //   queryFn: getWeeklyCaloriesIntake,
  //   staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
  // });

  const { data: foodHistoryData, isLoading: foodHistoryLoading } = useQuery({
    queryKey: [apiKeys.FOOD_HISTORY_LIST, date],
    queryFn: () => getFoodHistoryApi(formatToDateOnly(date)),
    enabled: isAuthenticated && isOnboardingComplete,
    // queryFn: () => getFoodHistoryListApi(),
  });

  const { mutateAsync: deleteFoodConsumption, isPending: deleteFoodLoading } =
    useMutation({
      mutationFn: (id: string) => deleteFoodConsumptionApi(id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [apiKeys.ACHIEVED_GOALS] });
        queryClient.invalidateQueries({ queryKey: [apiKeys.CALORIC_DETAILS] });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.FOOD_HISTORY_LIST],
        });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.WEEKLY_CALORIES_SUMMARY_CHART],
        });
        // queryClient.invalidateQueries({
        //   queryKey: [apiKeys.WEEKLY_INTAKE_CALORIES],
        // });
      },
    });

  return {
    caloricDetailsData: data,
    caloricDetailsLoading: isLoading,
    refetchCaloricDetails: refetch,
    achievedGoalData,
    achievedGoalLoading,
    refetchAchievedGoals,
    foodHistoryData,
    foodHistoryLoading,
    deleteFoodConsumption,
  };
};
