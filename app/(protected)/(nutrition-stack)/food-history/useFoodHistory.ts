import {
  addFoodConsumptionApi,
  getBarcodeScanApi,
  getFoodHistoryApi,
  getFoodHistoryListApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useFoodHistory = (barcode?: number) => {
  const queryClient = useQueryClient();
  const {
    data: foodHistoryData,
    isLoading: foodHistoryLoading,
    refetch: refetchFoodHistory,
  } = useQuery({
    queryKey: [apiKeys.FOOD_HISTORY_LIST],
    queryFn: () => getFoodHistoryListApi(),
  });

  const { mutateAsync: handleAddMeal, isPending: addMealLoading } = useMutation(
    {
      mutationFn: addFoodConsumptionApi,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [apiKeys.FOOD_HISTORY] });
        queryClient.invalidateQueries({ queryKey: [apiKeys.ACHIEVED_GOALS] });
        queryClient.invalidateQueries({
          queryKey: [apiKeys.WEEKLY_INTAKE_CALORIES],
        });
      },
    }
  );

  const { data: barCodeData, isLoading: isLoadingBarCodeData } = useQuery({
    queryKey: [apiKeys.BARCODE, barcode],
    queryFn: () => getBarcodeScanApi(barcode),
    enabled: !!barcode, // Prevents the query from running if barcode is undefined/null/empty
  });

  return {
    foodHistoryData,
    foodHistoryLoading,
    refetchFoodHistory,
    handleAddMeal,
    addMealLoading,
    barCodeData,
    isLoadingBarCodeData,
  };
};
