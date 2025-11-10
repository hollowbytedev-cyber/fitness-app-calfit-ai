import {
  _getWeeklyCheckinQuestions,
  _submitWeeklyCheckInApi,
} from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useWeeklyCheckin = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: [apiKeys.WEEKLY_CHECKIN_QUESTIONS],
    queryFn: _getWeeklyCheckinQuestions,
    staleTime: 1000 * 60 * 5, // 5 minutes before data becomes stale
  });

  const {
    mutateAsync: handleSubmitCheckInAnswers,
    isPending: isLoadingWeeklyCheckIn,
  } = useMutation({
    mutationFn: _submitWeeklyCheckInApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [apiKeys.weeklyCheckInLogsList],
      });
    },
  });

  return {
    weeklyCheckInQuestions: data,
    weeklyCheckInLoading: isLoading,
    handleSubmitCheckInAnswers,
    isLoadingWeeklyCheckIn,
  };
};
