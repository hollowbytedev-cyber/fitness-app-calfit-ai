import { useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { _getWeightGraphData, getOnboardingData } from "@/api/apiFunctions";
import { apiKeys } from "@/constants/apiRoutes";

export const useProfile = ({ startDate, endDate }) => {
  const {
    data: weightGraphData,
    isLoading: weightGraphLoading,
    refetch: refetchWeightGraph,
  } = useQuery({
    queryKey: [apiKeys.GET_WEIGHT_GRAPH_DATA, startDate, endDate],
    queryFn: () => _getWeightGraphData({ startDate, endDate }),
    enabled: false, // 👈 prevent auto fetch
  });

  const { data: onboardingData, isLoading: isLoadingOnboarding } = useQuery({
    queryKey: [apiKeys.ONBOARDING],
    queryFn: () => getOnboardingData(),
  });

  // 🔁 Refetch when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      refetchWeightGraph();
    }, [startDate, endDate])
  );

  return {
    weightGraphData,
    weightGraphLoading,
    onboardingData,
    isLoadingOnboarding,
  };
};
