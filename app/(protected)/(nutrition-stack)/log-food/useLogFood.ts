import {
  getCustomFoodListApi,
  getFoodHistoryListApi,
  getFoodListApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useQuery } from "@tanstack/react-query";

export const useLogFood = (query: string) => {
  const {
    data: foodListData,
    isLoading: foodListLoading,
    refetch: refetchFoodList,
  } = useQuery({
    queryKey: [apiKeys.ALL_FOOD_LIST, query], // Add query to the queryKey
    queryFn: () => getFoodListApi(query),
    enabled: query?.length > 1, // Only enable the query when query is not empty
  });

  const {
    data: foodConsumptionHistoryData,
    isLoading: foodConsumptionHistoryLoading,
    refetch: refetchFoodConsumptionHistory,
  } = useQuery({
    queryKey: [apiKeys.FOOD_HISTORY_LIST, query],
    queryFn: () => getCustomFoodListApi(query),
    enabled: query?.length > 1,
  });

  const { data: searchFoodHistoryData, isLoading: searchFoodHistoryLoading } =
    useQuery({
      queryKey: [apiKeys.SEARCH_FOOD_HISTORY, query],
      queryFn: () => getFoodHistoryListApi(query),
    });

  return {
    foodListData,
    foodListLoading,
    refetchFoodList,
    foodConsumptionHistoryData,
    foodConsumptionHistoryLoading,
    refetchFoodConsumptionHistory,
    searchFoodHistoryData,
    searchFoodHistoryLoading,
  };
};
