import {
  _isWeeklyCheckpointSubmitted,
  _weeklyCheckinLogs,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useQuery } from "@tanstack/react-query";

export const useWeeklyCheckinLog = () => {
  const { data: weeklyCheckinLogs, isLoading: isLoadingWeeklyCheckInLogs } =
    useQuery({
      queryKey: [apiKeys.weeklyCheckInLogsList],
      queryFn: _weeklyCheckinLogs,
    });

  console.log("weeklyCheckinLogs", weeklyCheckinLogs);
  return {
    weeklyCheckinLogs,
    isLoadingWeeklyCheckInLogs,
  };
};
