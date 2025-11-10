import { _fetchAppleHealthDetails } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useQuery } from "@tanstack/react-query";

export const useGoals = (startDate: string, endDate: string) => {
  const { data: goalsData, isLoading: goalsLoading } = useQuery({
    queryKey: [apiKeys.APPLE_HEALTH_GOALS, startDate, endDate],
    queryFn: () =>
      _fetchAppleHealthDetails({
        start_date: startDate,
        end_date: endDate,
      }),
  });

  return {
    goalsData,
    goalsLoading,
  };
};
