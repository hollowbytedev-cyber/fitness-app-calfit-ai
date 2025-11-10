import { getAchievedGoalApi } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { formatToDateOnly } from "@/utils/dateUtils";
import { useQuery } from "@tanstack/react-query";

export const useNutritionDetails = (date: string) => {
  const {
    data: nutritionDetailsData,
    isLoading: nutritionDetailsLoading,
    refetch: refetchNutritionDetails,
  } = useQuery({
    queryKey: [apiKeys.NUTRITION_DETAILS, date],
    queryFn: () => getAchievedGoalApi(formatToDateOnly(date)),
    enabled: !!date,
  });

  return {
    nutritionDetailsData,
    nutritionDetailsLoading,
    refetchNutritionDetails,
  };
};
