import {
  deleteFoodConsumptionApi,
  getAchievedGoalApi,
  getCaloricDetailApi,
  getFoodHistoryApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { formatToDateOnly } from "@/utils/dateUtils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useMealPlan = (date: string) => {
  const queryClient = useQueryClient();
  const {
    data: foodHistoryData,
    isLoading: foodHistoryLoading,
    refetch: refetchFoodHistory,
  } = useQuery({
    queryKey: [apiKeys.FOOD_HISTORY, date],
    queryFn: () => getFoodHistoryApi(formatToDateOnly(date)),
  });

  const { data: caloricDetailsData, isLoading: caloricDetailsLoading } =
    useQuery({
      queryKey: [apiKeys.CALORIC_DETAILS],
      queryFn: getCaloricDetailApi,
      staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
    });

  const { data: achievedGoalData, isLoading: achievedGoalLoading } = useQuery({
    queryKey: [apiKeys.ACHIEVED_GOALS, date],
    queryFn: () => getAchievedGoalApi(formatToDateOnly(date)),
    // staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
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
    foodHistoryData,
    foodHistoryLoading,
    refetchFoodHistory,
    caloricDetailsData,
    caloricDetailsLoading,
    achievedGoalData,
    achievedGoalLoading,
    deleteFoodConsumption,
    deleteFoodLoading,
  };
};
